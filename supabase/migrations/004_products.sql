begin;
create table public.products (
 id bigint generated always as identity primary key,
 updated_at timestamptz not null default now(),
 slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
 title text not null check(trim(title)<>''),
 summary text not null check(trim(summary)<>''),
 description text not null default '',
 category text not null check(trim(category)<>''),
 price text not null check(trim(price)<>''),
 image integer not null default 4,
 cover text not null default '' check(cover='' or cover ~ '^https://'),
 previews text[] not null default '{}',
 related text[] not null default '{}',
 featured boolean not null default false,
 published boolean not null default false,
 gumroad_url text not null default '',
 check ((not published and gumroad_url='') or gumroad_url ~ '^https://([a-zA-Z0-9-]+\.)?gumroad\.com/l/[a-zA-Z0-9_-]+([/?#][^[:space:]]*)?$')
);
create trigger timestamp_products before insert or update on public.products
for each row execute function public.stamp_content();
alter table public.products enable row level security;
revoke all on public.products from public, anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert,update,delete on public.products to authenticated;
create policy "Published products" on public.products for select to anon,authenticated using (published);
create policy "Editors manage products" on public.products for all to authenticated
 using (exists(select 1 from public.editors where user_id=(select auth.uid())))
 with check (exists(select 1 from public.editors where user_id=(select auth.uid())));
commit;
