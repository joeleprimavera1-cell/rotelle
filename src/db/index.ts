import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

const connectionString = process.env.DATABASE_URL;

// Client for queries
const queryClient = postgres(connectionString, { max: 1 });

// Drizzle ORM instance
export const db = drizzle(queryClient);
