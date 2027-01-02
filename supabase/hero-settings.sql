-- Aura Element: editable homepage hero settings.
-- Run this in the Supabase SQL Editor after supabase/schema.sql.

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