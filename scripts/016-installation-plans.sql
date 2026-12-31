create table public.mpe_installation_plans (
 project_id uuid primary key references public.mpe_projects(id) on delete cascade,
 revision integer not null check (revision>0),
 floors jsonb not null check (jsonb_typeof(floors)='array' and jsonb_array_length(floors) <= 50 and octet_length(floors::text)<=4194304),
 updated_at timestamptz not null default now()
);
alter table public.mpe_installation_plans enable row level security;
revoke all on public.mpe_installation_plans from public,anon,authenticated;
grant select,insert,update on public.mpe_installation_plans to authenticated;
create policy owner_only on public.mpe_installation_plans for all to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('mpe-plans','mpe-plans',false,12582912,array['image/jpeg','image/png','image/webp']);
create policy mpe_plan_media on storage.objects for all to authenticated
 using (bucket_id='mpe-plans' and (select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid)
 with check (bucket_id='mpe-plans' and (select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid
 and name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(jpg|png|webp)$'
 and exists(select from public.mpe_projects p where p.id::text=split_part(name,'/',1)));
