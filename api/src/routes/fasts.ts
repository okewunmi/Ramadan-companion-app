import { Router } from 'express';
import { z } from 'zod';
import { sql } from '../db.js';
import { dayString, rangeQuery } from '../lib/validate.js';
import { currentUserId } from '../middleware/auth.js';

export const fastsRouter = Router();

/** status: null clears the entry. */
const putBody = z.object({ status: z.enum(['fasted', 'missed', 'excused']).nullable() });

/** GET /v1/fasts?from=YYYY-MM-DD&to=YYYY-MM-DD */
fastsRouter.get('/', async (req, res) => {
  const { from, to } = rangeQuery.parse(req.query);
  const fasts = await sql`
    SELECT day::text AS day, status
    FROM fasts
    WHERE user_id = ${currentUserId(req)} AND day BETWEEN ${from} AND ${to}
    ORDER BY day
  `;
  res.json({ fasts });
});

fastsRouter.put('/:day', async (req, res) => {
  const day = dayString.parse(req.params.day);
  const { status } = putBody.parse(req.body);
  const userId = currentUserId(req);

  if (status === null) {
    await sql`DELETE FROM fasts WHERE user_id = ${userId} AND day = ${day}`;
    res.json({ fast: null });
    return;
  }

  const [row] = await sql`
    INSERT INTO fasts (user_id, day, status)
    VALUES (${userId}, ${day}, ${status})
    ON CONFLICT (user_id, day) DO UPDATE SET status = EXCLUDED.status, updated_at = now()
    RETURNING day::text AS day, status
  `;
  res.json({ fast: row });
});
