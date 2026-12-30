import { Router } from 'express';
import { z } from 'zod';
import { sql } from '../db.js';
import { dayString } from '../lib/validate.js';
import { currentUserId } from '../middleware/auth.js';

export const khatmRouter = Router();

const TOTAL_PAGES = 604;

const putBody = z.object({
  goalDays: z.number().int().min(1).max(365),
  startedOn: dayString,
  pagesRead: z.number().int().min(0).max(TOTAL_PAGES),
});

const select = (userId: string) => sql`
  SELECT goal_days AS "goalDays", started_on::text AS "startedOn", pages_read AS "pagesRead"
  FROM khatm_plans WHERE user_id = ${userId}
`;

khatmRouter.get('/', async (req, res) => {
  const [plan] = await select(currentUserId(req));
  res.json({ plan: plan ?? null });
});

khatmRouter.put('/', async (req, res) => {
  const body = putBody.parse(req.body);
  const userId = currentUserId(req);
  await sql`
    INSERT INTO khatm_plans (user_id, goal_days, started_on, pages_read)
    VALUES (${userId}, ${body.goalDays}, ${body.startedOn}, ${body.pagesRead})
    ON CONFLICT (user_id) DO UPDATE
      SET goal_days = EXCLUDED.goal_days,
          started_on = EXCLUDED.started_on,
          pages_read = EXCLUDED.pages_read,
          updated_at = now()
  `;
  const [plan] = await select(userId);
  res.json({ plan });
});
