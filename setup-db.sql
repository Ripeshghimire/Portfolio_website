-- =========================================================
-- Run this ENTIRE script in your new Supabase SQL Editor:
-- https://supabase.com/dashboard/project/xvtqdpzoatiqxkmnoeps/sql
-- =========================================================

-- 1. Create tables
CREATE TABLE IF NOT EXISTS profile (
  id integer PRIMARY KEY DEFAULT 1,
  data jsonb NOT NULL DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS projects (
  id text PRIMARY KEY,
  title text,
  description text,
  tech text[],
  github text,
  live text,
  featured boolean DEFAULT false,
  sort_order integer DEFAULT 0
);

CREATE TABLE IF NOT EXISTS articles (
  slug text PRIMARY KEY,
  title text,
  date date,
  excerpt text,
  tags text[],
  content text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- 2. Disable RLS so the publishable key can read/write everything
--    (safe for a personal portfolio — no sensitive data)
ALTER TABLE profile DISABLE ROW LEVEL SECURITY;
ALTER TABLE projects DISABLE ROW LEVEL SECURITY;
ALTER TABLE articles DISABLE ROW LEVEL SECURITY;
