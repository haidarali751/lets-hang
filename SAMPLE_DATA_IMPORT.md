# Sample Events Data - Import Guide

This CSV file contains 11 sample events (10 live + 1 draft) that you can import into your Supabase database for testing.

## Quick Import (Recommended)

### Option 1: Using Supabase Dashboard

1. Go to your Supabase project
2. Click **"Table Editor"** in the left sidebar
3. Select the `events` table
4. Click **"Insert"** → **"Import data from CSV"**
5. Select `sample-events.csv`
6. Click **"Import"**

### Option 2: Using SQL Editor

1. Go to **"SQL Editor"** in Supabase Dashboard
2. Create a new query
3. Copy and paste the SQL below
4. Click **"Run"**

```sql
-- Insert sample events
INSERT INTO events (id, name, "hostPhone", "startDateTime", "endDateTime", location, "costPerPerson", description, capacity, gallery, links, theme, "coverImage", status, created_at, updated_at)
VALUES
  (
    '550e8400-e29b-41d4-a716-446655440001',
    'Summer BBQ Party',
    '1234567890',
    '2025-12-15T18:00:00.000Z',
    '2025-12-15T22:00:00.000Z',
    'Central Park - Picnic Area 3',
    25,
    'Join us for an amazing summer BBQ with great food and music! Bring your friends and family for an unforgettable evening.',
    50,
    '["https://images.unsplash.com/photo-1555939594-58d7cb561ad1"]'::jsonb,
    '[{"title":"RSVP Form","url":"https://forms.gle/example1"},{"title":"Menu","url":"https://example.com/menu"}]'::jsonb,
    '{"background":"linear-gradient(135deg, #667eea 0%, #764ba2 100%)","isImage":false,"textColor":"#ffffff"}'::jsonb,
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1',
    'live',
    '2025-11-20T10:00:00.000Z',
    '2025-11-20T10:00:00.000Z'
  ),
  (
    '550e8400-e29b-41d4-a716-446655440002',
    'Tech Meetup 2025',
    '9876543210',
    '2025-12-20T19:00:00.000Z',
    '2025-12-20T21:00:00.000Z',
    'WeWork - Downtown Office',
    0,
    'Network with fellow developers and tech enthusiasts. Free pizza and drinks!',
    100,
    '["https://images.unsplash.com/photo-1540575467063-178a50c2df87"]'::jsonb,
    '[{"title":"Event Page","url":"https://meetup.com/example"}]'::jsonb,
    '{"background":"linear-gradient(135deg, #f093fb 0%, #f5576c 100%)","isImage":false,"textColor":"#ffffff"}'::jsonb,
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87',
    'live',
    '2025-11-21T14:30:00.000Z',
    '2025-11-21T14:30:00.000Z'
  ),
  (
    '550e8400-e29b-41d4-a716-446655440003',
    'Yoga in the Park',
    '5551234567',
    '2025-12-10T07:00:00.000Z',
    '2025-12-10T08:30:00.000Z',
    'Riverside Park - North Lawn',
    15,
    'Start your day with a refreshing yoga session in nature. All levels welcome!',
    30,
    '["https://images.unsplash.com/photo-1544367567-0f2fcb009e0b"]'::jsonb,
    '[{"title":"What to Bring","url":"https://example.com/yoga-guide"}]'::jsonb,
    '{"background":"linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)","isImage":false,"textColor":"#ffffff"}'::jsonb,
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b',
    'live',
    '2025-11-22T09:15:00.000Z',
    '2025-11-22T09:15:00.000Z'
  );
```

## Sample Events Included

### Live Events (10)
1. **Summer BBQ Party** - Outdoor BBQ event ($25)
2. **Tech Meetup 2025** - Developer networking (Free)
3. **Yoga in the Park** - Morning yoga session ($15)
4. **Movie Night Under Stars** - Outdoor movie screening ($10)
5. **Coffee & Code** - Casual coding session ($5)
6. **Art Gallery Opening** - Art exhibition (Free)
7. **Weekend Hiking Trip** - Full day hike ($30)
8. **Board Game Night** - Game cafe event ($12)
9. **Cooking Workshop** - Italian cooking class ($45)
10. **New Year's Eve Bash** - NYE party ($75)

### Draft Events (1)
11. **Draft Event - Planning** - Incomplete event in draft status

## Event Data Structure

Each event includes:
- ✅ Unique UUID
- ✅ Event name and description
- ✅ Host phone number
- ✅ Date and time
- ✅ Location
- ✅ Cost per person (some free, some paid)
- ✅ Capacity
- ✅ Gallery images (Unsplash URLs)
- ✅ Links (RSVP forms, menus, etc.)
- ✅ Theme (gradient backgrounds)
- ✅ Cover image
- ✅ Status (live or draft)
- ✅ Timestamps

## Testing Scenarios

### Test Draft Loading
- Phone: `1234567890`
- Should load: "Draft Event - Planning"

### Test Multiple Events by Same Host
- Phone: `1234567890`
- Has 2 events: Summer BBQ Party (live) + Draft Event (draft)

### Test Different Event Types
- **Free events**: Tech Meetup, Art Gallery Opening
- **Paid events**: All others (ranging from $5 to $75)
- **Different capacities**: From 15 to 200 people
- **Various times**: Morning, afternoon, evening, late night

## Verification

After importing, verify in Supabase:

1. Go to **Table Editor** → `events`
2. You should see 11 rows
3. Check:
   - ✅ 10 events with `status = 'live'`
   - ✅ 1 event with `status = 'draft'`
   - ✅ All fields populated correctly
   - ✅ JSONB fields (gallery, links, theme) formatted properly

## Troubleshooting

### CSV Import Fails
**Solution**: Use SQL Editor method instead (more reliable)

### JSONB Format Errors
**Solution**: The SQL method handles JSONB conversion automatically

### Duplicate ID Errors
**Solution**: Delete existing events first or use different UUIDs

## Clean Up

To remove all sample data:

```sql
-- Delete all sample events
DELETE FROM events 
WHERE id IN (
  '550e8400-e29b-41d4-a716-446655440001',
  '550e8400-e29b-41d4-a716-446655440002',
  '550e8400-e29b-41d4-a716-446655440003',
  '550e8400-e29b-41d4-a716-446655440004',
  '550e8400-e29b-41d4-a716-446655440005',
  '550e8400-e29b-41d4-a716-446655440006',
  '550e8400-e29b-41d4-a716-446655440007',
  '550e8400-e29b-41d4-a716-446655440008',
  '550e8400-e29b-41d4-a716-446655440009',
  '550e8400-e29b-41d4-a716-446655440010',
  '550e8400-e29b-41d4-a716-446655440011'
);
```

## Notes

- All image URLs are from Unsplash (free to use)
- Phone numbers are fictional
- Dates are set in December 2025 / January 2026
- All events use gradient backgrounds (no uploaded images)
- Links are example URLs (not real)

Enjoy testing your app! 🎉
