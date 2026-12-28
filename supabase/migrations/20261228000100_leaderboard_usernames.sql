-- FluxGrid 1.2.3 | Add saved usernames to the existing global Credit leaderboard.
-- Run once in the project's SQL Editor after the Credit leaderboard is installed.
-- Both the current player and the requested page use the same display names.
begin;
create or replace function flux_rank_private.credit_board(p_page integer)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare
  viewer uuid := auth.uid();
  result jsonb;
begin
  if viewer is null or not exists (
    select 1 from auth.identities i join public.flux_pilots p on p.uid = i.user_id
    where i.user_id = viewer and i.provider = 'web3'
      and i.provider_id ~ '^web3:solana:[1-9A-HJ-NP-Za-km-z]{32,44}$'
  ) then
    raise exception 'Sign in with Solana to view the leaderboard' using errcode = '42501';
  end if;

  -- Match the active game wallet. Before activation use the verified sign-in
  -- address, including players without any transactions or cleared levels.
  with players as (
    select distinct on (p.uid) p.uid,
      coalesce(nullif(p.state->>'paidWallet',''),split_part(i.provider_id,':',3)) as address
    from public.flux_pilots p join auth.identities i on i.user_id = p.uid
    where i.provider = 'web3'
      and i.provider_id ~ '^web3:solana:[1-9A-HJ-NP-Za-km-z]{32,44}$'
    order by p.uid, i.provider_id
  ), balances as (
    select p.uid, p.address, coalesce(b.available,0) as credit,
      -- Only the optional display name is public. Keep account metadata private.
      case when jsonb_typeof(u.raw_user_meta_data->'fluxgrid_username') = 'string'
        and char_length(u.raw_user_meta_data->>'fluxgrid_username') between 1 and 20
        and (u.raw_user_meta_data->>'fluxgrid_username') !~ '[[:cntrl:]<>]'
        then u.raw_user_meta_data->>'fluxgrid_username' end as username
    from players p
    left join auth.users u on u.id = p.uid
    left join lateral public.flux_balances(p.uid) b on b.wallet = p.address
  ), ranked as (
    select row_number() over (order by credit desc,address collate "C",uid) as position,
      jsonb_build_object('rank',rank() over (order by credit desc),
        'username',username,
        'wallet',left(address,4)||'…'||right(address,4),
        'credit',credit,'self',uid=viewer) as entry
    from balances
  ), counts as (
    select count(*) as total, greatest(1,(count(*)+24)/25) as pages from ranked
  ), paging as (
    select *, least(greatest(coalesce(p_page,1),1),pages) as page from counts
  )
  select jsonb_build_object(
    'total',total,'page',page,'pages',pages,
    'mine',(select entry from ranked where entry->>'self'='true' limit 1),
    'rows',coalesce((select jsonb_agg(entry order by position) from ranked
      where position > (page-1)*25 and position <= page*25),'[]'::jsonb)
  ) into result from paging;
  return result;
end $$;
revoke all on function flux_rank_private.credit_board(integer) from public, anon, authenticated;
grant execute on function flux_rank_private.credit_board(integer) to authenticated;

commit;
