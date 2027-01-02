-- Aura Element: products, admin access, image storage and orders.
-- Run this file in the Supabase SQL Editor after creating your project.

create extension if not exists pgcrypto;

-- ─── Admin users ────────────────────────────────────────────────────────────

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

drop policy if exists "Users can read their own admin status" on public.admin_users;
create policy "Users can read their own admin status"
  on public.admin_users for select
  to authenticated
  using (auth.uid() = user_id);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- ─── Products ───────────────────────────────────────────────────────────────

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  tagline text not null default '',
  short_description text not null default '',
  description text not null default '',
  mrp_price numeric(10, 2) not null default 1199,
  sale_price numeric(10, 2) not null default 799,
  main_image text not null default '',
  secondary_image text not null default '',
  gallery jsonb not null default '[]'::jsonb,
  concentration numeric(5, 2) not null default 25,
  volume text not null default '50 ml',
  longevity text not null default '14+ hours',
  gender text not null default 'Unisex',
  mood text not null default 'Fresh',
  notes jsonb not null default '{"top":[],"heart":[],"base":[]}'::jsonb,
  bundle_eligible boolean not null default true,
  in_stock boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Compatibility with the earlier Aura Element products table.
alter table public.products add column if not exists slug text;
alter table public.products add column if not exists tagline text not null default '';
alter table public.products add column if not exists short_description text not null default '';
alter table public.products add column if not exists mrp_price numeric(10, 2) not null default 1199;
alter table public.products add column if not exists sale_price numeric(10, 2) not null default 799;
alter table public.products add column if not exists main_image text not null default '';
alter table public.products add column if not exists secondary_image text not null default '';
alter table public.products add column if not exists gallery jsonb not null default '[]'::jsonb;
alter table public.products add column if not exists volume text not null default '50 ml';
alter table public.products add column if not exists longevity text not null default '14+ hours';
alter table public.products add column if not exists gender text not null default 'Unisex';
alter table public.products add column if not exists mood text not null default 'Fresh';
alter table public.products add column if not exists notes jsonb not null default '{"top":[],"heart":[],"base":[]}'::jsonb;
alter table public.products add column if not exists bundle_eligible boolean not null default true;
alter table public.products add column if not exists updated_at timestamptz not null default now();

do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'products' and column_name = 'price'
  ) then
    alter table public.products alter column price drop not null;
  end if;
end $$;

create unique index if not exists products_slug_unique on public.products(slug);
create index if not exists products_in_stock_idx on public.products(in_stock);
create index if not exists products_created_at_idx on public.products(created_at desc);

alter table public.products enable row level security;

drop policy if exists "Products are publicly readable" on public.products;
drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products for select
  using (true);

drop policy if exists "Admins can manage products" on public.products;
create policy "Admins can manage products"
  on public.products for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ─── Orders ─────────────────────────────────────────────────────────────────

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  razorpay_order_id text unique not null,
  razorpay_payment_id text,
  customer jsonb not null,
  items jsonb not null,
  subtotal numeric(10, 2) not null,
  bundle_discount numeric(10, 2) not null default 0,
  delivery_fee numeric(10, 2) not null default 0,
  total numeric(10, 2) not null,
  currency text not null default 'INR',
  status text not null default 'paid',
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

drop policy if exists "Admins can read orders" on public.orders;
create policy "Admins can read orders"
  on public.orders for select
  to authenticated
  using (public.is_admin());

-- Orders are written by the server with the service-role key after payment
-- verification. No public insert/update policy is intentionally created.

-- ─── Product image storage ──────────────────────────────────────────────────

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Public can read product images" on storage.objects;
create policy "Public can read product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "Admins can upload product images" on storage.objects;
create policy "Admins can upload product images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "Admins can update product images" on storage.objects;
create policy "Admins can update product images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin())
  with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "Admins can delete product images" on storage.objects;
create policy "Admins can delete product images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin());

-- ─── Create your first admin ────────────────────────────────────────────────
-- 1. Create a user in Supabase Authentication → Users.
-- 2. Run this with that user's email:
--
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'you@example.com';
-- ─── Editable homepage hero ─────────────────────────────────────────────────

create table if not exists public.site_settings (
  id text primary key,
  hero_eyebrow text not null default '',
  hero_title text not null default '',
  hero_title_emphasis text not null default '',
  hero_lead text not null default '',
  hero_image text not null default '',
  hero_offer_label text not null default '',
  hero_offer_title text not null default '',
  hero_offer_subtitle text not null default '',
  updated_at timestamptz not null default now()
);

insert into public.site_settings (
  id,
  hero_eyebrow,
  hero_title,
  hero_title_emphasis,
  hero_lead,
  hero_image,
  hero_offer_label,
  hero_offer_title,
  hero_offer_subtitle
)
values (
  'home',
  'Parfum-grade · Made for every day',
  'Find the scent that feels like',
  'you.',
  'Aura Element Perfume is made with 25% oil concentration for long-lasting wear on clothes. Four distinct signatures, one very easy way to make an entrance.',
  'https://i.postimg.cc/SKmknBDz/Firefly-Gemini-Flash-(3).png',
  'The easy yes',
  'Any 2 for ₹999',
  'Mix, match and save ₹599.'
)
on conflict (id) do nothing;

alter table public.site_settings enable row level security;

drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

drop policy if exists "Admins can manage site settings" on public.site_settings;
create policy "Admins can manage site settings"
  on public.site_settings for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());
