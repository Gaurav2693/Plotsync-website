-- Run this in Supabase SQL Editor once per project.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  company text default '',
  phone text default '',
  role text not null default 'viewer' check (role in ('admin', 'manager', 'agent', 'viewer')),
  created_at timestamptz not null default now()
);

create table if not exists public.plots (
  id text primary key,
  facing text,
  area_sq_ft integer not null,
  status text not null check (status in ('available', 'reserved', 'sold')),
  price numeric(12,2) not null,
  zone text not null default 'North Zone',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.visits (
  id uuid primary key default gen_random_uuid(),
  plot_id text not null references public.plots(id) on delete cascade,
  agent_id uuid references auth.users(id) on delete set null,
  verified boolean not null default false,
  verified_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

insert into public.plots (id, facing, area_sq_ft, status, price, zone)
values
  ('A-101', 'East', 1200, 'available', 54000, 'North Zone'),
  ('A-102', 'North', 1400, 'reserved', 64500, 'East Zone'),
  ('B-201', 'West', 1500, 'sold', 72000, 'South Zone'),
  ('C-301', 'South', 1000, 'available', 47000, 'West Zone')
on conflict (id) do nothing;

alter table public.profiles enable row level security;
alter table public.plots enable row level security;
alter table public.visits enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'profiles' and policyname = 'profiles_select_own'
  ) then
    create policy profiles_select_own on public.profiles
      for select to authenticated
      using (auth.uid() = id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'profiles' and policyname = 'profiles_update_own'
  ) then
    create policy profiles_update_own on public.profiles
      for update to authenticated
      using (auth.uid() = id)
      with check (auth.uid() = id);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'plots' and policyname = 'plots_select_authenticated'
  ) then
    create policy plots_select_authenticated on public.plots
      for select to authenticated
      using (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'visits' and policyname = 'visits_select_authenticated'
  ) then
    create policy visits_select_authenticated on public.visits
      for select to authenticated
      using (true);
  end if;
end $$;
