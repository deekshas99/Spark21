#!/bin/bash

# Supabase Connection Setup Script
# This script helps you set up your Supabase connection

echo "🔧 Supabase Connection Setup"
echo "=============================="
echo ""

# Your project details
PROJECT_ID="irwhznqfkudczvcpeyap"
PASSWORD="RrK#G66MVu?-U75"

# URL encode the password
ENCODED_PASSWORD=$(node -e "console.log(encodeURIComponent('$PASSWORD'))")

echo "Project ID: $PROJECT_ID"
echo ""

# Try different connection string formats
echo "Trying connection string formats..."
echo ""

# Format 1: Direct connection
CONNECTION_STRING_1="postgresql://postgres:${ENCODED_PASSWORD}@db.${PROJECT_ID}.supabase.co:5432/postgres?sslmode=require"
echo "Format 1 (Direct): $CONNECTION_STRING_1" | sed 's/:[^:@]*@/:***@/g'
echo ""

# Format 2: Connection pooling
CONNECTION_STRING_2="postgresql://postgres.${PROJECT_ID}:${ENCODED_PASSWORD}@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
echo "Format 2 (Pooler): $CONNECTION_STRING_2" | sed 's/:[^:@]*@/:***@/g'
echo ""

echo "📋 Instructions:"
echo "1. Go to https://supabase.com/dashboard/project/${PROJECT_ID}/settings/database"
echo "2. Copy the exact connection string from the 'Connection string' section"
echo "3. Make sure to URL-encode special characters in the password"
echo "4. Set it as: export DATABASE_URL='your-connection-string'"
echo ""
echo "Or run: npm run db:push (after setting DATABASE_URL)"
echo ""












