-- Run this once in your Supabase SQL Editor to enable instant product updates & image uploads

create table if not exists public.products (
  id text primary key,
  slug text unique not null,
  name text not null,
  urdu_name text default '',
  category text not null,
  audience text default '',
  size text default '',
  longevity text default '',
  best_seller boolean default false,
  new_arrival boolean default false,
  price integer,
  old_price integer,
  images jsonb default '[]'::jsonb,
  sizes jsonb default '[]'::jsonb,
  scent_family text default '',
  description text default '',
  featured boolean default false,
  in_stock boolean default true,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.products enable row level security;

drop policy if exists "Public read access" on public.products;
create policy "Public read access"
  on public.products for select
  using (true);

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Public image read" on storage.objects;
create policy "Public image read"
  on storage.objects for select
  using (bucket_id = 'product-images');
