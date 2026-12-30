import { Router } from 'express';
import { z } from 'zod';
import { sql } from '../db.js';
import { dayString, rangeQuery } from '../lib/validate.js';
import { currentUserId } from '../middleware/auth.js';

export const deedsRouter = Router();

export const DEED_KEYS = [
  'fajr',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
  'taraweeh',
  'quran',
  'dhikr',
  'charity',
] as const;

const putBody = z.object({
  done: z
    .array(z.enum(DEED_KEYS))
    .max(DEED_KEYS.length)
    .transform((keys) => [...new Set(keys)]),
});

/** GET /v1/deeds?from=YYYY-MM-DD&to=YYYY-MM-DD */
deedsRouter.get('/', async (req, res) => {
  const { from, to } = rangeQuery.parse(req.query);
  const deeds = await sql`
    SELECT day::text AS day, done
    FROM daily_deeds
    WHERE user_id = ${currentUserId(req)} AND day BETWEEN ${from} AND ${to}
    ORDER BY day
  `;
  res.json({ deeds });
});

/** PUT /v1/deeds/2026-03-14 { "done": ["fajr", "dhuhr"] } (idempotent) */
deedsRouter.put('/:day', async (req, res) => {
  const day = dayString.parse(req.params.day);
  const { done } = putBody.parse(req.body);
  const [row] = await sql`
    INSERT INTO daily_deeds (user_id, day, done)
    VALUES (${currentUserId(req)}, ${day}, ${JSON.stringify(done)}::jsonb)
    ON CONFLICT (user_id, day) DO UPDATE SET done = EXCLUDED.done, updated_at = now()
    RETURNING day::text AS day, done
  `;
  res.json({ deed: row });
});
