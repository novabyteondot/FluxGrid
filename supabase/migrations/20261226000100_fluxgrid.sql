create table public.flux_pilots(
 uid uuid primary key references auth.users(id) on delete cascade,
 alias text not null unique default ('Pilot '||left(gen_random_uuid()::text,8)),
 version integer not null default 0,
 state jsonb not null default '{"balance":0,"best":[],"skips":[],"active":null,"hint":false}',
 stars integer not null default 0 check(stars between 0 and 480),
 cleared integer not null default 0 check(cleared between 0 and 160),
 last_request uuid
);
create index flux_rank on public.flux_pilots(stars desc,cleared desc,alias);
create table public.flux_payments(
 id uuid primary key default gen_random_uuid(),
 uid uuid not null references auth.users(id) on delete restrict,
 request_id uuid not null,
 wallet text not null check(wallet ~ '^[1-9A-HJ-NP-Za-km-z]{32,44}$'),
 kind text not null check(kind in ('deposit','withdraw')),
 credits integer not null check(credits between 1 and 1000000000),
 units text generated always as ((credits::bigint*100000)::text) stored,
 status text not null,
 signature text unique,
 created bigint not null default floor(extract(epoch from now())),
 updated bigint not null default floor(extract(epoch from now())),
 unique(uid,request_id),
 check((kind='deposit' and status in ('open','credited')) or
       (kind='withdraw' and status in ('reserved','cancelled','processing','paid'))),
 check((signature is not null)=(status in ('credited','paid')))
);
create index flux_history on public.flux_payments(uid,created desc);
create index flux_balance on public.flux_payments(uid,wallet,status);
alter table public.flux_pilots enable row level security;
alter table public.flux_payments enable row level security;
revoke all on public.flux_pilots,public.flux_payments from public,anon,authenticated;
grant select,insert,update on public.flux_pilots,public.flux_payments to service_role;

create function public.flux_balances(p_uid uuid)
returns table(wallet text,available bigint,held bigint)
language sql stable security invoker set search_path='' as $$
 select wallet,sum(case when status='credited' then credits when status in ('reserved','processing','paid') then -credits else 0 end),
 sum(case when status in ('reserved','processing') then credits else 0 end)
 from public.flux_payments where uid=p_uid group by wallet
$$;
create function public.flux_order(p_uid uuid,p_wallet text,p_key uuid,p_kind text,p_credits integer)
returns public.flux_payments language plpgsql security invoker set search_path='' as $$
declare existing public.flux_payments;
begin
 perform pg_advisory_xact_lock(hashtextextended(p_uid::text,0));
 select * into existing from public.flux_payments where uid=p_uid and request_id=p_key;
 if found then
   if (existing.wallet,existing.kind,existing.credits) is distinct from (p_wallet,p_kind,p_credits) then
     raise exception 'Request conflict';
   end if;
   return existing;
 end if;
 if p_kind='withdraw' and coalesce((select available from public.flux_balances(p_uid) where wallet=p_wallet),0)<p_credits then
   raise exception 'Insufficient paid credits';
 end if;
 insert into public.flux_payments(uid,wallet,request_id,kind,credits,status)
 values(p_uid,p_wallet,p_key,p_kind,p_credits,case when p_kind='deposit' then 'open' else 'reserved' end)
 returning * into existing;
 return existing;
end $$;
revoke all on function public.flux_balances(uuid),public.flux_order(uuid,text,uuid,text,integer) from public,anon,authenticated;
grant execute on function public.flux_balances(uuid),public.flux_order(uuid,text,uuid,text,integer) to service_role;
