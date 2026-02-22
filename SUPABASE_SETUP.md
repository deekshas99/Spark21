# Supabase Setup Guide

## Connecting to Supabase

Your application is now configured to work with Supabase as the backend database.

## Step 1: Get Your Supabase Connection String

1. Go to [supabase.com](https://supabase.com) and sign in
2. Create a new project or select an existing one
3. Go to **Settings** → **Database**
4. Scroll down to **Connection string** section
5. Select **URI** tab
6. Copy the connection string (it looks like: `postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres`)

## Step 2: Set the Environment Variable

### Option A: Set in your environment
```bash
export DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
```

### Option B: Use SUPABASE_DB_URL
```bash
export SUPABASE_DB_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
```

### Option C: Create a .env file (for local development)
Create a `.env` file in the root directory:
```
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

**Note:** Replace `[YOUR-PASSWORD]` with your actual database password and `[PROJECT-REF]` with your project reference.

## Step 3: Push Schema to Supabase

After setting the connection string, push your schema to Supabase:

```bash
npm run db:push
```

This will create all the necessary tables:
- `users`
- `projects`
- `waitlist`
- `products`

## Step 4: Verify Connection

Test the connection:

```bash
npm run db:query list-products
```

Or use Drizzle Studio to browse your database:

```bash
npm run db:studio
```

## Supabase Features You Can Use

### 1. Supabase Dashboard
- Access at: `https://supabase.com/dashboard/project/[YOUR-PROJECT]`
- View tables, run queries, manage data
- Monitor database performance

### 2. Row Level Security (RLS)
You can enable RLS policies in Supabase dashboard for additional security.

### 3. Real-time Subscriptions
Supabase supports real-time subscriptions if you want to add live updates to your app.

### 4. Supabase Client (Optional)
If you want to use Supabase's JavaScript client for additional features:

```bash
npm install @supabase/supabase-js
```

## Connection String Format

Your Supabase connection string should look like:
```
postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true
```

Or the direct connection:
```
postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

## Troubleshooting

### Connection Issues
- Make sure your IP is allowed in Supabase dashboard (Settings → Database → Connection Pooling)
- Check that the password is correct
- Verify the project reference is correct

### SSL Connection
If you get SSL errors, add `?sslmode=require` to your connection string:
```
postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres?sslmode=require
```

## Next Steps

1. Set your `DATABASE_URL` environment variable
2. Run `npm run db:push` to create tables
3. Start your server: `npm run dev`
4. Your app will now use Supabase as the backend!












