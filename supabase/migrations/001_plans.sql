create table public.plans (
 id bigint generated always as identity primary key,
 slug text unique not null check (slug ~ '^[a-z0-9-]+$'),
 title text not null,
 image integer not null,
 tag text not null,
 minutes int not null check(minutes>0),
 summary text not null,
 meals jsonb not null check(jsonb_typeof(meals)='array' and jsonb_array_length(meals)=4),
 published boolean not null default false
);
alter table public.plans enable row level security;
revoke all on public.plans from anon, authenticated;
grant select on public.plans to anon, authenticated;
create policy "Public plans" on public.plans for select to anon, authenticated using (published);
