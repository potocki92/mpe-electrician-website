-- Wall times in Europe/Warsaw. All visits share one installer.
create table public.mpe_jobs(
 id uuid primary key default gen_random_uuid(),
 lead_id uuid not null references public.leads(id) on delete cascade,
 title text not null check(length(btrim(title)) between 1 and 120),
 address text not null default '' check(length(address)<=240),
 starts timestamp not null, ends timestamp not null,
 state text not null default 'planned' check(state in ('planned','done','cancelled')),
 created_at timestamptz not null default now(),
 check(ends>starts and isfinite(starts) and isfinite(ends)),
 exclude using gist(tsrange(starts,ends,'[)') with &&) where (state<>'cancelled')
);
create table public.mpe_quotes(
 id uuid primary key default gen_random_uuid(),
 lead_id uuid not null references public.leads(id) on delete cascade,
 number bigint generated always as identity unique,
 created_at timestamptz not null default now(),
 customer text not null check(length(btrim(customer)) between 1 and 160),
 location text not null default '' check(length(location)<=180),
 items jsonb not null check(jsonb_typeof(items)='array' and jsonb_array_length(items) between 1 and 60 and length(items::text)<40000),
 note text not null default '' check(length(note)<=350)
);
create table public.mpe_history(
 id uuid primary key default gen_random_uuid(),
 lead_id uuid not null references public.leads(id) on delete cascade,
 created_at timestamptz not null default now(),
 kind text not null default 'note' check(kind in ('note','job','status')),
 body text not null check(length(btrim(body)) between 1 and 2000)
);
create index mpe_jobs_lead on public.mpe_jobs(lead_id);
alter table public.mpe_jobs enable row level security;
revoke all on public.mpe_jobs from public,anon,authenticated;
grant select on public.mpe_jobs to authenticated;
create policy owner_only on public.mpe_jobs for all to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create index mpe_quotes_lead on public.mpe_quotes(lead_id);
alter table public.mpe_quotes enable row level security;
revoke all on public.mpe_quotes from public,anon,authenticated;
grant select on public.mpe_quotes to authenticated;
create policy owner_only on public.mpe_quotes for all to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create index mpe_history_lead on public.mpe_history(lead_id);
alter table public.mpe_history enable row level security;
revoke all on public.mpe_history from public,anon,authenticated;
grant select on public.mpe_history to authenticated;
create policy owner_only on public.mpe_history for all to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
grant insert(lead_id,title,address,starts,ends),update(title,address,starts,ends,state) on public.mpe_jobs to authenticated;
grant insert(lead_id,customer,location,items,note) on public.mpe_quotes to authenticated;
grant insert(lead_id,body) on public.mpe_history to authenticated;

create function public.mpe_work_log() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if tg_table_name='leads' then
   if new.deleted_at is not null then
     update public.mpe_jobs set state='cancelled' where lead_id=new.id and state='planned';
   elsif new.status is distinct from old.status then
     insert into public.mpe_history(lead_id,kind,body) values(new.id,'status',new.status::text);
   end if;
 else
   insert into public.mpe_history(lead_id,kind,body) values(new.lead_id,'job',
     (case when new.state='cancelled' then 'Anulowano' when new.state='done' then 'Wykonano'
       when tg_op='INSERT' then 'Zaplanowano' else 'Zmieniono termin lub szczegóły' end)
       ||' • '||new.title||' • '||to_char(new.starts,'DD.MM.YYYY HH24:MI')||' – '||to_char(new.ends,'DD.MM.YYYY HH24:MI'));
 end if;
 return new;
end $$;
revoke all on function public.mpe_work_log() from public,anon,authenticated;
create trigger mpe_job_log after insert or update on public.mpe_jobs for each row execute function public.mpe_work_log();
create trigger mpe_status_log after update of status,deleted_at on public.leads for each row execute function public.mpe_work_log();
