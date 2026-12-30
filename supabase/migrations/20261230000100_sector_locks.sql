begin;
-- Check the saved pilot before a paid entry. Denied entries cost no Credit.
create or replace function flux_timer_private.require_open_level()
returns trigger language plpgsql security invoker set search_path = '' as $$
declare
  first_ten int[] := array[0,1,2,4,5,6,7,8,9,3];
  lvl int := new.level_index;
  pos int := coalesce(array_position(first_ten,lvl)-1,lvl);
  s jsonb;
  k int;
begin
  select state into strict s from public.flux_pilots
    where uid=new.uid for update;
  for i in 0..((pos/20)*20+19) loop
    k := coalesce(first_ten[i+1],i);
    if coalesce((s->'best'->>k)::int,0)>0 then continue; end if;
    -- All prior sectors must be clear. Replay requires a full sector.
    if i/20=pos/20 and coalesce((s->'best'->>lvl)::int,0)=0 then
      if i=pos then return new; end if;
      if (s->'skips') @> jsonb_build_array(k) then continue; end if;
    end if;
    raise exception 'Level locked';
  end loop;
  return new;
end $$;
revoke all on function flux_timer_private.require_open_level() from public,anon,authenticated;
drop trigger if exists flux_lock_sector on public.flux_game_ledger;
create trigger flux_lock_sector before insert on public.flux_game_ledger
for each row when (new.action='enter')
execute function flux_timer_private.require_open_level();
commit;
