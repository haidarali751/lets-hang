# Supabase Setup Guide

## Why Supabase?
- ✅ **Easier setup** than Firebase (2 minutes vs 10 minutes)
- ✅ **More generous free tier** (500MB database, 1GB file storage, 2GB bandwidth)
- ✅ **PostgreSQL database** (more powerful than Firestore)
- ✅ **Built-in authentication** and real-time subscriptions
- ✅ **Auto-generated REST API**

## Step 1: Create Supabase Project (2 minutes)

1. Go to [https://supabase.com](https://supabase.com)
2. Click **"Start your project"** or **"New project"**
3. Sign in with GitHub (recommended) or email
4. Click **"New project"**
5. Fill in:
   - **Name**: `lets-hang`
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free
6. Click **"Create new project"**
7. Wait ~2 minutes for project to be ready

## Step 2: Create Events Table

1. In your Supabase project, click **"Table Editor"** in the left sidebar
2. Click **"Create a new table"**
3. Configure the table:

**Table name**: `events`

**Columns** (click "+ Add column" for each):

| Name | Type | Default Value | Primary | Nullable |
|------|------|---------------|---------|----------|
| id | uuid | `gen_random_uuid()` | ✅ Yes | ❌ No |
| name | text | - | ❌ No | ❌ No |
| hostPhone | text | - | ❌ No | ❌ No |
| startDateTime | text | - | ❌ No | ❌ No |
| endDateTime | text | - | ❌ No | ✅ Yes |
| location | text | - | ❌ No | ❌ No |
| costPerPerson | numeric | - | ❌ No | ✅ Yes |
| description | text | `''` | ❌ No | ❌ No |
| capacity | integer | - | ❌ No | ✅ Yes |
| gallery | jsonb | `'[]'::jsonb` | ❌ No | ❌ No |
| links | jsonb | `'[]'::jsonb` | ❌ No | ❌ No |
| theme | jsonb | `'{}'::jsonb` | ❌ No | ❌ No |
| coverImage | text | - | ❌ No | ✅ Yes |
| status | text | `'draft'` | ❌ No | ❌ No |
| created_at | timestamptz | `now()` | ❌ No | ❌ No |
| updated_at | timestamptz | `now()` | ❌ No | ❌ No |

4. **Enable Row Level Security (RLS)**: ✅ Check this box
5. Click **"Save"**

## Step 3: Set Up Row Level Security Policies

1. Click **"Authentication"** → **"Policies"** in the left sidebar
2. Find the `events` table
3. Click **"New Policy"**

### Policy 1: Allow Read for Live Events
- **Policy name**: `Allow read for live events`
- **Allowed operation**: SELECT
- **Target roles**: `public`
- **USING expression**:
```sql
status = 'live'
```
- Click **"Review"** → **"Save policy"**

### Policy 2: Allow Read for Drafts
- **Policy name**: `Allow read for drafts`
- **Allowed operation**: SELECT
- **Target roles**: `public`
- **USING expression**:
```sql
status = 'draft'
```
- Click **"Review"** → **"Save policy"**

### Policy 3: Allow Insert
- **Policy name**: `Allow insert for all`
- **Allowed operation**: INSERT
- **Target roles**: `public`
- **WITH CHECK expression**:
```sql
"hostPhone" IS NOT NULL
```
- Click **"Review"** → **"Save policy"**

### Policy 4: Allow Update
- **Policy name**: `Allow update for host`
- **Allowed operation**: UPDATE
- **Target roles**: `public`
- **USING expression**:
```sql
true
```
- **WITH CHECK expression**:
```sql
"hostPhone" = "hostPhone"
```
- Click **"Review"** → **"Save policy"**

### Policy 5: Allow Delete
- **Policy name**: `Allow delete for host`
- **Allowed operation**: DELETE
- **Target roles**: `public`
- **USING expression**:
```sql
true
```
- Click **"Review"** → **"Save policy"**

## Step 4: Get API Credentials

1. Click **"Settings"** (gear icon) in the left sidebar
2. Click **"API"**
3. You'll see:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **Project API keys**:
     - `anon` `public` key (this is safe to use in your frontend)

4. Copy these values

## Step 5: Configure Environment Variables

1. In your project root, create `.env` file:
```bash
cp .env.example .env
```

2. Edit `.env` and paste your credentials:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

3. **Important**: Never commit `.env` to git (already in `.gitignore`)

## Step 6: Test the Integration

1. Start your dev server:
```bash
npm run dev
```

2. Open the app in your browser

3. **Test Draft Saving**:
   - Enter a phone number (10+ digits, e.g., "1234567890")
   - Fill in event name
   - Wait 2 seconds
   - You should see "✓ Saved [time]"
   - Check Supabase Dashboard → Table Editor → `events` table
   - You should see a new row with `status = 'draft'`

4. **Test Draft Loading**:
   - Refresh the page
   - Enter the same phone number
   - Form should auto-fill with your draft

5. **Test Go Live**:
   - Fill in all required fields
   - Click "🚀 Go live"
   - You should see success message with event URL
   - Check Supabase → `events` table → `status` should be `'live'`

## Verify in Supabase Dashboard

1. Go to **Table Editor** → `events`
2. You should see your events
3. Click on a row to see details:
   - `status`: "draft" or "live"
   - `hostPhone`: your phone number
   - `created_at` and `updated_at`: timestamps
   - All other event data

## Troubleshooting

### Error: "Invalid API key"
**Solution**: 
- Check `.env` file has correct `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Restart dev server after creating `.env`

### Error: "Row Level Security policy violation"
**Solution**:
- Go to Supabase Dashboard → Authentication → Policies
- Verify all 5 policies are created
- Check policy expressions match exactly

### Draft not saving
**Solution**:
- Enter phone number with 10+ digits
- Wait 2 seconds after typing
- Check browser console for errors
- Verify table structure matches Step 2

### Draft not loading
**Solution**:
- Check Supabase Table Editor for existing drafts
- Verify phone number matches exactly
- Check browser console for errors

## Supabase vs Firebase Comparison

| Feature | Supabase | Firebase |
|---------|----------|----------|
| **Setup Time** | 2-5 minutes | 10-15 minutes |
| **Database** | PostgreSQL (SQL) | Firestore (NoSQL) |
| **Free Tier** | 500MB DB, 1GB storage | 1GB storage |
| **Queries** | SQL (more powerful) | Limited queries |
| **Real-time** | Built-in | Built-in |
| **Auth** | Built-in | Built-in |
| **Learning Curve** | Easier (SQL) | Medium (NoSQL) |

## Free Tier Limits

### Supabase Free Tier
- ✅ **500MB database**
- ✅ **1GB file storage**
- ✅ **2GB bandwidth/month**
- ✅ **50,000 monthly active users**
- ✅ **Unlimited API requests**
- ✅ **500MB database backups**

### Estimated Usage
- **Small app** (<100 events/day): **FREE**
- **Medium app** (1000 events/day): **FREE**
- **Large app** (10,000 events/day): **FREE** (until you hit 500MB DB)

## Optional: Enable Storage for Images

1. Go to **Storage** in Supabase Dashboard
2. Click **"Create a new bucket"**
3. **Name**: `event-images`
4. **Public bucket**: ✅ Yes
5. Click **"Create bucket"**

6. Set storage policies:
   - Allow public read
   - Allow authenticated upload

## Production Deployment

### Update RLS Policies for Production
For better security in production, you can add phone verification:

```sql
-- Update policy to require authentication
CREATE POLICY "Allow update for authenticated host"
ON events FOR UPDATE
USING (auth.jwt() ->> 'phone' = "hostPhone");
```

### Deploy to Vercel/Netlify
1. Push code to GitHub
2. Connect to Vercel/Netlify
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy!

## Monitoring & Analytics

1. Go to **Reports** in Supabase Dashboard
2. Monitor:
   - Database size
   - API requests
   - Bandwidth usage
   - Active users

## Support

If you encounter issues:
1. Check Supabase Dashboard → Logs
2. Review browser console
3. Verify `.env` configuration
4. Check RLS policies
5. Visit [Supabase Discord](https://discord.supabase.com) for help

## Next Steps

- ✅ Set up Supabase project
- ✅ Create events table
- ✅ Configure RLS policies
- ✅ Test draft saving
- ✅ Test Go Live
- 🔲 Add phone authentication (optional)
- 🔲 Enable image storage (optional)
- 🔲 Deploy to production
