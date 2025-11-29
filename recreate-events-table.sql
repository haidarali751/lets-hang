-- Complete SQL to recreate the events table with proper defaults
-- Run this in Supabase SQL Editor

-- Drop the existing table (WARNING: This will delete all data!)
DROP TABLE IF EXISTS events CASCADE;

-- Create the table with proper defaults
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    "hostPhone" TEXT NOT NULL,
    "startDateTime" TEXT NOT NULL,
    "endDateTime" TEXT,
    location TEXT NOT NULL,
    "costPerPerson" NUMERIC,
    description TEXT NOT NULL DEFAULT '',
    capacity INTEGER,
    gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
    links JSONB NOT NULL DEFAULT '[]'::jsonb,
    theme JSONB NOT NULL DEFAULT '{}'::jsonb,
    "coverImage" TEXT,
    status TEXT NOT NULL DEFAULT 'draft',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE events ENABLE ROW LEVEL SECURITY;

-- Policy 1: Allow read for live events
CREATE POLICY "Allow read for live events"
ON events FOR SELECT
TO public
USING (status = 'live');

-- Policy 2: Allow read for drafts
CREATE POLICY "Allow read for drafts"
ON events FOR SELECT
TO public
USING (status = 'draft');

-- Policy 3: Allow insert
CREATE POLICY "Allow insert for all"
ON events FOR INSERT
TO public
WITH CHECK ("hostPhone" IS NOT NULL);

-- Policy 4: Allow update
CREATE POLICY "Allow update for host"
ON events FOR UPDATE
TO public
USING (true)
WITH CHECK ("hostPhone" = "hostPhone");

-- Policy 5: Allow delete
CREATE POLICY "Allow delete for host"
ON events FOR DELETE
TO public
USING (true);

-- Verify the table structure
SELECT 
    column_name, 
    column_default, 
    is_nullable,
    data_type
FROM information_schema.columns
WHERE table_name = 'events'
ORDER BY ordinal_position;
