create table public.mpe_installation_views(
project_id uuid references public.mpe_projects(id) on delete cascade not null,
part text not null check(length(part) between 1 and 42),
revision int not null default 1 check(revision>0),
body jsonb not null check(octet_length(body::text) < 4000000),
primary key(project_id,part));
alter table public.mpe_installation_views enable row level security;
revoke all on public.mpe_installation_views from public,anon,authenticated;
grant select,update(body,revision) on public.mpe_installation_views to authenticated;
create policy read_private_view on public.mpe_installation_views for select to authenticated using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create policy edit_private_state on public.mpe_installation_views for update to authenticated using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid and part in ('plan','board')) with check (part in ('plan','board') and jsonb_typeof(body)='object');