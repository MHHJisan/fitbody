-- Run this once in Supabase: SQL Editor > New query > paste > Run
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "read own row"   on public.profiles for select using (auth.uid() = id);
create policy "insert own row" on public.profiles for insert with check (auth.uid() = id);
create policy "update own row" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "delete own row" on public.profiles for delete using (auth.uid() = id);
