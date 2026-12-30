import { Router } from 'express';
import { sql } from '../db.js';
import { notFound } from '../lib/errors.js';
import { currentUserId } from '../middleware/auth.js';

export const meRouter = Router();

meRouter.get('/', async (req, res) => {
  const [user] = await sql`
    SELECT id, email, name, picture FROM users WHERE id = ${currentUserId(req)}
  `;
  if (!user) throw notFound('User not found');
  res.json({ user });
});

/** Permanently deletes the account and everything linked to it (ON DELETE CASCADE). */
meRouter.delete('/', async (req, res) => {
  await sql`DELETE FROM users WHERE id = ${currentUserId(req)}`;
  res.status(204).end();
});
