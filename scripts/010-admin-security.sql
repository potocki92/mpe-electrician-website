create table public.mpe_passkeys(
 id uuid primary key default gen_random_uuid(),
 credential_id text unique not null,
 public_key text not null,
 counter bigint not null check(counter>=0),
 label text not null check(length(label) between 1 and 60),
 created_at timestamptz not null default now(), last_used timestamptz
);
create table public.mpe_challenges(
 id uuid primary key default gen_random_uuid(), purpose text not null check(purpose in ('register','login')),
 challenge text not null unique, created_at timestamptz not null default now()
);
create table public.mpe_distinct_leads(
 first_id uuid references public.leads(id) on delete cascade,
 second_id uuid references public.leads(id) on delete cascade,
 primary key(first_id,second_id),check(first_id<second_id)
);
create table public.mpe_audit(
 id bigint generated always as identity primary key,
 at_time timestamptz not null default clock_timestamp(), actor text not null,
 entity text not null, action text not null, subject text not null,
 lead_id uuid, fields text[] not null default '{}', before_state jsonb, after_state jsonb
);
create index mpe_audit_order on public.mpe_audit(at_time desc,id desc);
alter table public.mpe_passkeys enable row level security;
revoke all on public.mpe_passkeys from public,anon,authenticated,service_role;
alter table public.mpe_challenges enable row level security;
revoke all on public.mpe_challenges from public,anon,authenticated,service_role;
alter table public.mpe_distinct_leads enable row level security;
revoke all on public.mpe_distinct_leads from public,anon,authenticated,service_role;
alter table public.mpe_audit enable row level security;
revoke all on public.mpe_audit from public,anon,authenticated,service_role;
grant select,insert,delete,update on public.mpe_passkeys,public.mpe_challenges to service_role;
grant select on public.mpe_audit to authenticated;
grant select,insert,delete on public.mpe_distinct_leads to authenticated;
create policy read_admin_log on public.mpe_audit for select to authenticated using((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create policy owner_distinct on public.mpe_distinct_leads for all to authenticated using((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create function public.mpe_begin_challenge(operation text,nonce text)
returns uuid language plpgsql security invoker set search_path='' as $$
declare ref uuid;
begin
 perform pg_advisory_xact_lock(52716338);
 delete from public.mpe_challenges where created_at<now()-interval '3 minutes';
 if (select count(*) from public.mpe_challenges where purpose=operation)>=60 then return null; end if;
 insert into public.mpe_challenges(purpose,challenge) values(operation,nonce) returning id into ref;
 return ref;
end $$;
revoke all on function public.mpe_begin_challenge(text,text) from public,anon,authenticated;
grant execute on function public.mpe_begin_challenge(text,text) to service_role;
select cron.schedule('mpe-expire-challenges','*/5 * * * *','delete from public.mpe_challenges where created_at < now() - interval ''3 minutes''');

-- Log business state and column names only. No submitted text, tokens, endpoints or key material.
create function public.mpe_audit_change() returns trigger language plpgsql security definer set search_path='' as $$
declare
 a jsonb:=coalesce(to_jsonb(old),'{}'::jsonb);
 b jsonb:=coalesce(to_jsonb(new),'{}'::jsonb);
 r jsonb:=case when tg_op='DELETE' then a else b end;
 keys text[];
 safe text[]:=array['status','state','published','is_active','starts','ends','number','accepted_at','done_at','read_at','due_at','deleted_at','leads','reminders'];
 who text:=case when auth.uid()='18bd25fc-b014-4849-a321-9a4000376418'::uuid then 'owner' else 'system' end;
 item text:=coalesce(r->>'id',r->>'first_id','');
 lid uuid;
begin
 if tg_table_name='mpe_passkeys' then who:='owner'; end if;
 if tg_table_name='mpe_devices' then item:=''; end if;
 if tg_table_name='leads' then lid:=(r->>'id')::uuid; else lid:=coalesce(r->>'lead_id',r->>'first_id')::uuid; end if;
 select array_agg(k order by k) into keys from jsonb_object_keys(a||b) as k
 where a->k is distinct from b->k and k not in ('queued_at','updated_at','public_key','credential_id','keys','endpoint','counter','provider_id','session_id','id','lead_id','created_at');
 if tg_op='UPDATE' and keys is null then return null; end if;
 insert into public.mpe_audit(actor,entity,action,subject,lead_id,fields,before_state,after_state)
 values(who,tg_table_name,tg_op,left(item,60),lid,coalesce(keys,'{}'::text[]),
 (select jsonb_object_agg(key,value) from jsonb_each(a) where key=any(safe) and key=any(keys)),
 (select jsonb_object_agg(key,value) from jsonb_each(b) where key=any(safe) and key=any(keys)));
 return null;
end $$;
revoke all on function public.mpe_audit_change() from public,anon,authenticated;
create trigger mpe_audit_write after insert or update or delete on public.leads for each row execute function public.mpe_audit_change();
create trigger mpe_audit_write after insert or update or delete on public.lead_replies for each row execute function public.mpe_audit_change();
create trigger mpe_audit_write after insert or update or delete on public.services for each row execute function public.mpe_audit_change();
create trigger mpe_audit_write after insert or update or delete on public.mpe_jobs for each row execute function public.mpe_audit_change();
create trigger mpe_audit_write after insert or update or delete on public.mpe_history for each row execute function public.mpe_audit_change();
create trigger mpe_audit_write after insert or update or delete on public.mpe_quotes for each row execute function public.mpe_audit_change();
create trigger mpe_audit_write after insert or update or delete on public.mpe_alerts for each row execute function public.mpe_audit_change();
create trigger mpe_audit_write after insert or update or delete on public.mpe_devices for each row execute function public.mpe_audit_change();
create trigger mpe_audit_write after insert or update or delete on public.mpe_portfolio for each row execute function public.mpe_audit_change();
create trigger mpe_audit_write after insert or update or delete on public.mpe_passkeys for each row execute function public.mpe_audit_change();
create trigger mpe_audit_write after insert or update or delete on public.mpe_distinct_leads for each row execute function public.mpe_audit_change();
