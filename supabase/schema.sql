-- Arun R portfolio: run this file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.portfolio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_portfolio_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.portfolio_admins where user_id = auth.uid()); $$;
grant execute on function public.is_portfolio_admin() to authenticated;

create table if not exists public.portfolio_profile (
  id integer primary key default 1 check (id = 1),
  display_name text not null default 'Arun R',
  headline text not null default 'Computer Science Graduate',
  bio text not null default '',
  email text not null default 'arun.coder2006@gmail.com',
  phone text not null default '6381948105',
  linkedin_url text not null default 'https://www.linkedin.com/in/arun-r-9706303a4',
  github_url text not null default 'https://github.com/arun-coder2006',
  updated_at timestamptz not null default now()
);
insert into public.portfolio_profile (id) values (1) on conflict (id) do nothing;

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  technologies text[] not null default '{}',
  project_url text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_skills (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  skill_name text not null,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 254),
  subject text not null check (char_length(subject) between 2 and 160),
  message text not null check (char_length(message) between 10 and 5000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.portfolio_admins enable row level security;
alter table public.portfolio_profile enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.portfolio_skills enable row level security;
alter table public.portfolio_messages enable row level security;

-- Admin membership is deliberately not readable/writable by browser clients.
-- Add your own Auth user's UUID to portfolio_admins from the SQL Editor.
create policy "Public can read profile" on public.portfolio_profile for select to anon, authenticated using (true);
create policy "Admins manage profile" on public.portfolio_profile for all to authenticated using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Public can read published projects" on public.portfolio_projects for select to anon, authenticated using (is_published or public.is_portfolio_admin());
create policy "Admins manage projects" on public.portfolio_projects for all to authenticated using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Public can read published skills" on public.portfolio_skills for select to anon, authenticated using (is_published or public.is_portfolio_admin());
create policy "Admins manage skills" on public.portfolio_skills for all to authenticated using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
create policy "Visitors can submit contact messages" on public.portfolio_messages for insert to anon, authenticated with check (true);
create policy "Admins read and manage messages" on public.portfolio_messages for all to authenticated using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());
