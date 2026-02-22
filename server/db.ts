import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";


const { Pool } = pg;

// FORCE SUPABASE CONNECTION (bypass Replit DATABASE_URL)
const databaseUrl =
  "postgresql://postgres.irwhznqfkudczvcpeyap:1816159908Deeksha@aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres";

console.log("DATABASE_URL BEING USED:", databaseUrl);

// Configure pool for Supabase (connection pooling recommended)
export const pool = new Pool({ 
  connectionString: databaseUrl,
  ssl: { rejectUnauthorized: false },
  // Supabase connection pool settings
  max: 10, // Maximum number of clients in the pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

export const db = drizzle(pool, { schema });
