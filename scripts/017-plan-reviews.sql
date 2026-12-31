create table public.mpe_plan_reviews (
 id uuid primary key default gen_random_uuid(),
 project_id uuid not null references public.mpe_projects(id) on delete cascade,
 revision integer not null check (revision>0),
 access_key uuid not null unique default gen_random_uuid(),
 created_at timestamptz not null default now(),
 expires_at timestamptz not null default (now()+interval '14 days'),
 revoked boolean not null default false,
 snapshot jsonb not null check(jsonb_typeof(snapshot)='object' and octet_length(snapshot::text)<=6000000),
 decision text check(decision in ('approved','changes')),
 feedback text check(length(feedback)<=2000),
 answered_at timestamptz
);
create index mpe_review_project on public.mpe_plan_reviews(project_id,created_at desc);
alter table public.mpe_plan_reviews enable row level security;
revoke all on public.mpe_plan_reviews from public,anon,authenticated;
grant select,insert,update(revoked) on public.mpe_plan_reviews to authenticated;
create policy review_owner on public.mpe_plan_reviews for all to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid)
 with check ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);

create function public.mpe_view_review(ticket uuid) returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('snapshot',snapshot,'revision',revision,'expires',expires_at,'decision',decision,'feedback',feedback)
 from public.mpe_plan_reviews where access_key=ticket and not revoked and expires_at>now()
$$;
create function public.mpe_reply_review(ticket uuid,choice text,commentary text) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if choice is null or choice not in ('approved','changes') or length(coalesce(commentary,''))>2000 or (choice='changes' and btrim(coalesce(commentary,''))='') then return false; end if;
 update public.mpe_plan_reviews set decision=choice,feedback=btrim(commentary),answered_at=now()
 where access_key=ticket and not revoked and expires_at>now() and decision is null;
 return found;
end
$$;
revoke execute on function public.mpe_view_review(uuid), public.mpe_reply_review(uuid,text,text) from public,anon,authenticated;
grant execute on function public.mpe_view_review(uuid), public.mpe_reply_review(uuid,text,text) to anon,authenticated;
