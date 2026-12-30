/**
 * Minimal forward-only migration runner.
 *
 * Applies every migrations/*.sql file that has not run yet, in filename order,
 * each inside its own transaction. Uses a direct `pg` connection because the
 * HTTP driver does not accept multi-statement scripts.
 *
 * Usage: npm run migrate
 */
import 'dotenv/config';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import pg from 'pg';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error('DATABASE_URL is not set');
  process.exit(1);
}

const dir = path.resolve(process.cwd(), 'migrations');
const client = new pg.Client({ connectionString: databaseUrl });

async function run() {
  await client.connect();
  await client.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name       text PRIMARY KEY,
      applied_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  const applied = new Set(
    (await client.query<{ name: string }>('SELECT name FROM schema_migrations')).rows.map((r) => r.name),
  );
  const files = (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort();

  let count = 0;
  for (const file of files) {
    if (applied.has(file)) continue;
    const script = await readFile(path.join(dir, file), 'utf8');
    console.log(`Applying ${file}`);
    try {
      await client.query('BEGIN');
      await client.query(script);
      await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
      await client.query('COMMIT');
      count++;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    }
  }
  console.log(count ? `Applied ${count} migration(s).` : 'Database is up to date.');
}

run()
  .catch((err) => {
    console.error('Migration failed:', err);
    process.exitCode = 1;
  })
  .finally(() => client.end());
