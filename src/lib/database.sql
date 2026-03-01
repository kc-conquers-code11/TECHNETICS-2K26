-- SQL Migration for CodeCraft 2026 Supabase tables

-- 1. Enrollments Table
CREATE TABLE IF NOT EXISTS enrollments (
  id uuid default gen_random_uuid() primary key,
  event_name text not null,
  email text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Messages Table
CREATE TABLE IF NOT EXISTS messages (
  id uuid default gen_random_uuid() primary key,
  player_name text not null,
  email text not null,
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Timeline Table (Optional, fallback exists in code)
CREATE TABLE IF NOT EXISTS timeline (
  id serial primary key,
  title text not null,
  date text not null,
  venue text not null,
  desc text not null
);

-- 4. Events Table (Optional, fallback exists in code)
CREATE TABLE IF NOT EXISTS events (
  id serial primary key,
  name text not null,
  venue text not null,
  time text not null,
  prize text not null,
  desc text not null
);

-- 5. Rules Table (Optional, fallback exists in code)
CREATE TABLE IF NOT EXISTS rules (
  id serial primary key,
  title text not null,
  content text not null
);

-- RLS (Row Level Security) Policies
-- Ensure to enable RLS and set policies based on your needs.
-- Example: Allow anon inserts, but block anon selects on private tables.
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE rules ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert to enrollments" ON enrollments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public insert to messages" ON messages FOR INSERT WITH CHECK (true);

-- Allow public read access to data intended for the frontend
CREATE POLICY "Allow public select on timeline" ON timeline FOR SELECT USING (true);
CREATE POLICY "Allow public select on events" ON events FOR SELECT USING (true);
CREATE POLICY "Allow public select on rules" ON rules FOR SELECT USING (true);

-- Admin data (messages and enrollments) shouldn't be publicly selectable
-- Create a policy for authenticated admins, or disable RLS for testing temporarily.
