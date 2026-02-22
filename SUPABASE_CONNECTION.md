# Supabase Connection Setup

## Your Project Details
- **Project ID**: `irwhznqfkudczvcpeyap`
- **Project Reference**: `irwhznqfkudczvcpeyap`

## Connection String Format

Your Supabase connection string will be:

```
postgresql://postgres:[YOUR-PASSWORD]@db.irwhznqfkudczvcpeyap.supabase.co:5432/postgres
```

## How to Get Your Database Password

1. Go to [Supabase Dashboard](https://supabase.com/dashboard/project/irwhznqfkudczvcpeyap)
2. Navigate to **Settings** → **Database**
3. Scroll to **Database password** section
4. If you don't remember it, you can **Reset database password**
5. Copy the password

## Setting Up the Connection

### Option 1: Set Environment Variable Directly

```bash
export DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.irwhznqfkudczvcpeyap.supabase.co:5432/postgres"
```

### Option 2: Use Connection Pooling (Recommended for Production)

```bash
export DATABASE_URL="postgresql://postgres.irwhznqfkudczvcpeyap:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true"
```

### Option 3: With SSL (Recommended)

```bash
export DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.irwhznqfkudczvcpeyap.supabase.co:5432/postgres?sslmode=require"
```

## Quick Setup Commands

After setting DATABASE_URL, run:

```bash
# Push schema to Supabase
npm run db:push

# Verify connection
npm run db:query list-products

# Or use Drizzle Studio
npm run db:studio
```

## Supabase Dashboard

Access your project dashboard:
https://supabase.com/dashboard/project/irwhznqfkudczvcpeyap












