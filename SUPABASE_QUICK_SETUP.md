# Quick Supabase Setup Guide

## Your Project Details
- **Project ID**: `irwhznqfkudczvcpeyap`
- **Password**: `RrK#G66MVu?-U75` (needs URL encoding)

## ⚠️ Important: Get the Correct Connection String

The connection string format might vary. Please get it directly from your Supabase dashboard:

1. Go to: https://supabase.com/dashboard/project/irwhznqfkudczvcpeyap/settings/database
2. Scroll to **Connection string** section
3. Select **URI** tab
4. Copy the **exact** connection string shown

## Setting Up the Connection

### Step 1: Get Your Connection String from Supabase Dashboard

The connection string should look like one of these formats:

**Direct Connection:**
```
postgresql://postgres:[PASSWORD]@db.irwhznqfkudczvcpeyap.supabase.co:5432/postgres
```

**Connection Pooling (Recommended):**
```
postgresql://postgres.irwhznqfkudczvcpeyap:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true
```

### Step 2: URL Encode Special Characters

Your password `RrK#G66MVu?-U75` contains special characters that need encoding:
- `#` becomes `%23`
- `?` becomes `%3F`

So the encoded password is: `RrK%23G66MVu%3F-U75`

### Step 3: Set the Environment Variable

```bash
export DATABASE_URL="postgresql://postgres:RrK%23G66MVu%3F-U75@[HOSTNAME]/postgres"
```

Replace `[HOSTNAME]` with the actual hostname from your Supabase dashboard.

### Step 4: Push Schema to Supabase

```bash
npm run db:push
```

### Step 5: Verify Connection

```bash
npm run db:query list-products
```

Or use Drizzle Studio:

```bash
npm run db:studio
```

## Troubleshooting

### If you get "ENOTFOUND" error:
- The hostname might be incorrect
- Check your Supabase dashboard for the exact hostname
- Make sure your project is fully provisioned

### If you get "Tenant or user not found":
- The connection string format might be wrong
- Use the exact format from your Supabase dashboard
- Make sure the password is correctly URL-encoded

### If you get SSL errors:
- Add `?sslmode=require` to your connection string
- Or use `?sslmode=verify-full` for stricter SSL

## Next Steps

1. Get the exact connection string from Supabase dashboard
2. URL-encode the password
3. Set `DATABASE_URL` environment variable
4. Run `npm run db:push`
5. Start your server: `npm run dev`












