-- JEE/NEET Analytics — Supabase Schema
-- Run this in the Supabase SQL Editor (https://supabase.com/dashboard → SQL Editor)

create table if not exists test_results (
  id uuid default gen_random_uuid() primary key,
  subject text not null,
  chapter_name text not null,
  total_questions integer not null check (total_questions > 0),
  correct integer not null check (correct >= 0),
  incorrect integer not null check (incorrect >= 0),
  time_spent integer not null check (time_spent > 0),  -- in minutes
  created_at timestamptz default now()
);

-- Enable Row Level Security (allow all for anonymous access — tighten for production)
alter table test_results enable row level security;

create policy "Allow anonymous read" on test_results
  for select using (true);

create policy "Allow anonymous insert" on test_results
  for insert with check (true);

-- Index for faster ordering
create index if not exists idx_test_results_created_at on test_results (created_at desc);
