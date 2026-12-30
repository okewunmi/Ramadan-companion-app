import { neon } from '@neondatabase/serverless';
import { config } from './config.js';

/**
 * Neon's HTTP driver: each query is a stateless HTTPS request, so many API
 * instances can run without exhausting Postgres connections.
 *
 * Always use the tagged-template form: sql`... ${value}`. Values are sent as
 * query parameters, which makes them safe from SQL injection.
 */
export const sql = neon(config.databaseUrl);

/** Checks the database is reachable. Used by the /health/db endpoint. */
export async function pingDb(): Promise<boolean> {
  const rows = await sql`SELECT 1 AS ok`;
  return rows.length === 1;
}
