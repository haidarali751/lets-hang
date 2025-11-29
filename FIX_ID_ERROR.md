# Fixing "null value in column id" Error

## Problem
You're getting this error when trying to create events:
```json
{
    "code": "23502",
    "message": "null value in column \"id\" of relation \"events\" violates not-null constraint"
}
```

## Root Cause
The `id` column in your Supabase `events` table doesn't have the `gen_random_uuid()` default value set correctly.

## Solution Options

### Option 1: Quick Fix (Recommended)
Run this SQL in your Supabase SQL Editor:

```sql
ALTER TABLE events 
ALTER COLUMN id SET DEFAULT gen_random_uuid();
```

**Steps:**
1. Go to your Supabase Dashboard
2. Click **"SQL Editor"** in the left sidebar
3. Click **"New Query"**
4. Paste the SQL above
5. Click **"Run"**

### Option 2: Verify and Fix All Defaults
If Option 1 doesn't work, run this to fix all default values:

```sql
-- Fix id column
ALTER TABLE events 
ALTER COLUMN id SET DEFAULT gen_random_uuid();

-- Fix created_at column
ALTER TABLE events 
ALTER COLUMN created_at SET DEFAULT now();

-- Fix updated_at column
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
```

### Option 3: Recreate Table (If nothing else works)
⚠️ **WARNING: This will delete all existing data!**

If the above options don't work, you may need to recreate the table. See `recreate-events-table.sql` for the complete script.

## How to Test

After running the fix, test with this payload (without id, created_at, updated_at):

```json
{
    "name": "Test Event",
    "hostPhone": "9898989898",
    "startDateTime": "2025-11-28T18:13",
    "location": "Test Location",
    "costPerPerson": 100,
    "description": "Test description",
    "gallery": [],
    "links": [],
    "theme": {
        "background": "#ffffff",
        "isImage": false,
        "textColor": "#000000"
    },
    "status": "draft"
}
```

The database should automatically generate:
- `id`: A UUID like `"550e8400-e29b-41d4-a716-446655440000"`
- `created_at`: Current timestamp
- `updated_at`: Current timestamp

## Verification

After applying the fix, verify the table structure:

```sql
SELECT 
    column_name, 
    column_default, 
    is_nullable,
    data_type
FROM information_schema.columns
WHERE table_name = 'events'
ORDER BY ordinal_position;
```

You should see:
- `id` → `gen_random_uuid()`
- `created_at` → `now()`
- `updated_at` → `now()`

## Why This Happened

When creating the table through Supabase's UI, the default value might not have been saved correctly. This is a common issue when:
1. The table was created manually without specifying defaults
2. The UI didn't properly save the default value
3. The table was imported from another source

## Code Changes Made

I've also updated the code to ensure we don't send these fields:
- ✅ Removed `created_at` and `updated_at` from `createEvent()` method
- ✅ Never send `id` field (let database generate it)

See: `src/services/supabase/supabaseEvents.service.ts`
