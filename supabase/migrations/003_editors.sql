-- Run once as the project owner after migrations 001 and 002.
begin;
create table public.editors (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.editors enable row level security;
revoke all on public.editors from public, anon, authenticated;
grant select on public.editors to authenticated;
create policy "Check own membership" on public.editors for select
  to authenticated using (user_id = (select auth.uid()));

grant insert, update, delete on public.plans, public.posts to authenticated;
create policy "Editors manage plans" on public.plans for all to authenticated
 using (exists (select 1 from public.editors where user_id = (select auth.uid())))
 with check (exists (select 1 from public.editors where user_id = (select auth.uid())));
create policy "Editors manage posts" on public.posts for all to authenticated
 using (exists (select 1 from public.editors where user_id = (select auth.uid())))
 with check (exists (select 1 from public.editors where user_id = (select auth.uid())));
commit;
