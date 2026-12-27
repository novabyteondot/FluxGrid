begin;
alter table public.flux_pilots alter column state set default '{"balance":0,"best":[],"skips":[],"active":null,"hint":false}'::jsonb;
create table public.flux_game_ledger(
 uid uuid not null references public.flux_pilots(uid),
 wallet text not null,
 request_id uuid not null,
 level_index integer not null check(level_index between 0 and 159),
 action text not null check(action in ('enter','finish','hint','skip')),
 delta integer not null check((action='finish' and delta>=0) or (action<>'finish' and delta<0)),
 created timestamptz not null default now(),
 primary key(uid,request_id)
);
alter table public.flux_game_ledger enable row level security;
revoke all on public.flux_game_ledger from public,anon,authenticated;
grant select,insert on public.flux_game_ledger to service_role;
create or replace function public.flux_balances(p_uid uuid)
returns table(wallet text,available bigint,held bigint)
language sql stable security invoker set search_path='' as $$
 select t.wallet,sum(t.delta)::bigint,sum(t.held)::bigint from (
 select wallet,case when status='credited' then credits when status in ('reserved','processing','paid') then -credits else 0 end delta,
 case when status in ('reserved','processing') then credits else 0 end held
 from public.flux_payments where uid=p_uid
 union all
 select wallet,delta,0 from public.flux_game_ledger where uid=p_uid
 ) t group by t.wallet
$$;

-- Share the withdrawal lock. Commit the charge/bonus and level progress together.
create or replace function public.flux_move(p_uid uuid,p_version integer,p_key uuid,p_state jsonb,p_stars integer,p_cleared integer,
 p_action text,p_level integer,p_delta integer)
returns public.flux_pilots language plpgsql security invoker set search_path='' as $$
declare pilot public.flux_pilots; w text:=p_state->>'paidWallet'; funds bigint;
begin
 perform pg_advisory_xact_lock(hashtextextended(p_uid::text,0));
 select * into pilot from public.flux_pilots where uid=p_uid for update;
 if not found or w is null then raise exception 'Missing pilot';end if;
 if pilot.last_request=p_key then return pilot;end if;
 if pilot.version<>p_version then raise exception 'Version changed';end if;
 select available into funds from public.flux_balances(p_uid) where wallet=w;
 if funds is null or funds+p_delta<0 then raise exception 'Insufficient credits';end if;
 if p_action='activate' then
   if pilot.state ? 'paidWallet' or p_delta<>0 or funds<=0 or p_state->>'active' is not null then raise exception 'Invalid activation';end if;
 else
   if pilot.state->>'paidWallet' is distinct from w then raise exception 'Wrong wallet';end if;
   if p_action='finish' and ((pilot.state->>'active')::integer is distinct from p_level or p_state->>'active' is not null) then raise exception 'No paid attempt';end if;
   insert into public.flux_game_ledger(uid,wallet,request_id,level_index,action,delta) values(p_uid,w,p_key,p_level,p_action,p_delta);
 end if;
 update public.flux_pilots set state=jsonb_set(p_state,'{balance}',to_jsonb(funds+p_delta)),version=version+1,last_request=p_key,stars=p_stars,cleared=p_cleared
 where uid=p_uid returning * into pilot;
 return pilot;
end $$;
revoke all on function public.flux_move(uuid,integer,uuid,jsonb,integer,integer,text,integer,integer) from public,anon,authenticated;
grant execute on function public.flux_move(uuid,integer,uuid,jsonb,integer,integer,text,integer,integer) to service_role;
commit;
