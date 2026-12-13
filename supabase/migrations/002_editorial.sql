begin;

create function public.valid_meals(items jsonb) returns boolean
language plpgsql immutable set search_path = pg_catalog as $$
declare meal jsonb;
begin
  if jsonb_typeof(items) <> 'array' or jsonb_array_length(items) <> 4 then return false; end if;
  for meal in select value from jsonb_array_elements(items) loop
    if jsonb_typeof(meal->'name') is distinct from 'string'
       or btrim(meal->>'name') = ''
       or jsonb_typeof(meal->'steps') is distinct from 'string'
       or btrim(meal->>'steps') = ''
       or jsonb_typeof(meal->'ingredients') is distinct from 'array'
    then return false; end if;
    if jsonb_array_length(meal->'ingredients') = 0 or exists (
      select from jsonb_array_elements(meal->'ingredients') ingredient
      where jsonb_typeof(ingredient) <> 'string' or btrim(ingredient #>> '{}') = ''
    ) then return false; end if;
  end loop;
  return true;
end $$;

alter table public.plans
  add column updated_at timestamptz not null default now(),
  add constraint plan_content check (
    length(btrim(title)) > 0 and length(btrim(summary)) > 0
    and length(btrim(tag)) > 0 and image >= 0 and public.valid_meals(meals)
  );

create table public.posts (
  id bigint generated always as identity primary key,
  slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (btrim(title) <> ''),
  summary text not null check (btrim(summary) <> ''),
  body text not null check (btrim(body) <> ''),
  author text not null check (btrim(author) <> ''),
  image integer not null check(image >= 0),
  plan_id bigint references public.plans(id) on delete set null,
  published boolean not null default false,
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

create function public.stamp_content() returns trigger
language plpgsql set search_path = pg_catalog as $$
begin
  new.updated_at := now();
  if tg_table_name = 'posts' then
    if new.published and new.published_at is null then new.published_at := now(); end if;
  end if;
  return new;
end $$;
create trigger timestamp_plans before insert or update on public.plans
for each row execute function public.stamp_content();
create trigger timestamp_posts before insert or update on public.posts
for each row execute function public.stamp_content();

alter table public.posts enable row level security;
revoke all on public.posts from public, anon, authenticated;
revoke all on public.plans from public;
grant select on public.posts to anon, authenticated;
create policy "Read published posts" on public.posts for select to anon, authenticated
using (published and published_at <= now());
create index posts_recent on public.posts(published_at desc) where published;
create index posts_plan on public.posts(plan_id);
commit;
