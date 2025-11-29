-- Fix the events table to ensure id column has proper default value
-- Run this in Supabase SQL Editor

-- First, check if the id column has the correct default
-- If not, alter it to use gen_random_uuid()

ALTER TABLE events 
ALTER COLUMN id SET DEFAULT gen_random_uuid();

-- Also ensure created_at and updated_at have proper defaults
ALTER TABLE events 
ALTER COLUMN created_at SET DEFAULT now();

ALTER TABLE events 
ALTER COLUMN updated_at SET DEFAULT now();

-- Verify the changes
SELECT 
    column_name, 
    column_default, 
    is_nullable,
    data_type
FROM information_schema.columns
WHERE table_name = 'events'
ORDER BY ordinal_position;
