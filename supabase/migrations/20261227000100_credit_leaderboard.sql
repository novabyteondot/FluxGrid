-- FluxGrid · Global leaderboard. Apply once after the game ledger migration.
-- Only the abbreviated address, available Credit and rank leave the database.
begin;
create schema if not exists flux_rank_private;
revoke all on schema flux_rank_private from public, anon, authenticated;
grant usage on schema flux_rank_private to authenticated;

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
    select p.uid, p.address, coalesce(b.available,0) as credit
    from players p
    left join lateral public.flux_balances(p.uid) b on b.wallet = p.address
  ), ranked as (
    select row_number() over (order by credit desc,address collate "C",uid) as position,
      jsonb_build_object('rank',rank() over (order by credit desc),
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

-- The API wrapper has no table privileges. The private reader accepts only a page number.
create or replace function public.flux_credit_leaderboard(p_page integer default 1)
returns jsonb language sql stable security invoker set search_path = ''
as $$ select flux_rank_private.credit_board(p_page) $$;
revoke all on function public.flux_credit_leaderboard(integer) from public, anon, authenticated;
grant execute on function public.flux_credit_leaderboard(integer) to authenticated;
notify pgrst, 'reload schema';
commit;
