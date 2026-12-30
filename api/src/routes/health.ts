import { Router } from 'express';
import { pingDb } from '../db.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({ ok: true });
});

/** Readiness probe: also checks the database connection. */
healthRouter.get('/db', async (_req, res) => {
  const ok = await pingDb();
  res.status(ok ? 200 : 503).json({ ok });
});
