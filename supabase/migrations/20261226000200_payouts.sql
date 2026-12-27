begin;
alter table public.flux_payments add column if not exists payout_wire text,
 add column if not exists payout_sig text, add column if not exists payout_from text;
create unique index if not exists flux_unique_wire on public.flux_payments(payout_sig) where payout_sig is not null;

-- Commit one signed transfer per reservation before it ever reaches Solana.
create or replace function public.flux_stage(p_uid uuid,p_id uuid,p_wallet text,p_credits integer,
 p_wire text,p_sig text,p_from text,p_budget bigint)
returns boolean language plpgsql security invoker set search_path='' as $$
declare t bigint;
begin
 perform pg_advisory_xact_lock(hashtextextended('flux_payouts',0));
 t:=floor(extract(epoch from clock_timestamp()));
 if p_budget is null or p_credits<=0 or p_budget < p_credits + (
 select coalesce(sum(credits),0) from public.flux_payments where kind='withdraw'
 and (status='processing' or (status='paid' and updated>=t-86400))
 ) then return false; end if;
 update public.flux_payments set payout_wire=p_wire,payout_sig=p_sig,payout_from=p_from,status='processing',updated=t
 where uid=p_uid and id=p_id and kind='withdraw' and status='reserved' and payout_sig is null
 and wallet=p_wallet and credits=p_credits;
 return found;
end $$;
revoke all on function public.flux_stage(uuid,uuid,text,integer,text,text,text,bigint) from public,anon,authenticated;
grant execute on function public.flux_stage(uuid,uuid,text,integer,text,text,text,bigint) to service_role;
commit;
