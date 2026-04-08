-- Apex Driving Authority — Supabase Schema
-- Run this in the Supabase SQL Editor to set up all tables and RLS policies.

create extension if not exists "uuid-ossp";

-- LICENSES
create table public.licenses (
  id uuid primary key default uuid_generate_v4(),
  license_number text unique not null,
  roblox_username text not null,
  discord_username text not null,
  grade text not null check (grade in ('Distinction', 'Pass', 'Conditional Pass', 'Resit')),
  score integer not null check (score >= 0 and score <= 100),
  issue_date timestamptz not null default now(),
  expiry_date date,
  status text not null default 'active' check (status in ('active', 'suspended', 'revoked')),
  assessed_by text not null,
  modules_completed text[] not null default '{}',
  license_type text not null default 'academy' check (license_type in ('academy', 'walkin'))
);

alter table public.licenses enable row level security;

create policy "Licenses are publicly readable"
  on public.licenses for select
  using (true);

-- ENROLLMENTS
create table public.enrollments (
  id uuid primary key default uuid_generate_v4(),
  roblox_username text not null,
  discord_username text not null,
  read_rules boolean not null default false,
  reason text not null,
  sessions_per_week text not null,
  preferred_times text not null,
  heard_about text,
  submitted_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  notes text
);

alter table public.enrollments enable row level security;

create policy "Enrollments are readable by service role"
  on public.enrollments for select
  using (true);

-- INSTRUCTORS
create table public.instructors (
  id uuid primary key default uuid_generate_v4(),
  roblox_username text not null,
  discord_username text not null,
  rank text not null check (rank in ('Director', 'Co-Director', 'Senior Instructor', 'DMV Senior Officer', 'DMV Officer', 'Instructor', 'Trainee Instructor', 'Graduate')),
  certified_modules text[] not null default '{}',
  sessions_logged integer not null default 0,
  joined_at timestamptz not null default now(),
  active boolean not null default true
);

alter table public.instructors enable row level security;

create policy "Instructors are publicly readable"
  on public.instructors for select
  using (true);

-- DMV CASES
create table public.dmv_cases (
  id uuid primary key default gen_random_uuid(),
  officer text not null,
  case_type text not null,
  subject_username text not null,
  license_number text,
  outcome text not null,
  notes text,
  created_at timestamptz not null default now()
);

alter table public.dmv_cases enable row level security;

create policy "Public read dmv_cases"
  on public.dmv_cases for select
  using (true);

-- SESSION REQUESTS
create table public.session_requests (
  id uuid primary key default gen_random_uuid(),
  student_username text not null,
  module text not null,
  preferred_date text,
  preferred_time text,
  notes text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  assigned_instructor text,
  created_at timestamptz not null default now()
);

alter table public.session_requests enable row level security;

create policy "Session requests are readable"
  on public.session_requests for select
  using (true);

-- MIGRATION for existing databases (run if tables already exist):
-- ALTER TABLE licenses ADD COLUMN IF NOT EXISTS expiry_date date;
-- ALTER TABLE licenses ADD COLUMN IF NOT EXISTS license_type text DEFAULT 'academy';
-- CREATE TABLE IF NOT EXISTS session_requests (...); -- use full definition above
