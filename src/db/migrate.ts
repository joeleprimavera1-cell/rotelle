import { migrate } from 'drizzle-orm/postgres-js/migrator';
import { db } from './index';

/**
 * Run database migrations
 * This function can be called from a script or during application startup
 */
export async function runMigrations() {
  try {
    console.log('Running migrations...');
    await migrate(db, { migrationsFolder: './drizzle' });
    console.log('Migrations completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  }
}
