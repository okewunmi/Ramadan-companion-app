import { Router } from 'express';
import { z } from 'zod';
import { sql } from '../db.js';
import { notFound } from '../lib/errors.js';
import { dayString } from '../lib/validate.js';
import { currentUserId } from '../middleware/auth.js';

export const donationsRouter = Router();

const createBody = z.object({
  amountMinor: z.number().int().positive().max(1_000_000_000_000),
  currency: z.string().length(3).transform((c) => c.toUpperCase()),
  cause: z.enum(['feed', 'zakat_fitr', 'water', 'other']),
  givenOn: dayString,
});

const listQuery = z.object({ limit: z.coerce.number().int().min(1).max(200).default(50) });

/** This is a personal giving LOG. The API does not move money. */
donationsRouter.get('/', async (req, res) => {
  const { limit } = listQuery.parse(req.query);
  const donations = await sql`
    SELECT id,
           amount_minor::text AS "amountMinor",
           currency::text AS currency,
           cause,
           given_on::text AS "givenOn"
    FROM donations
    WHERE user_id = ${currentUserId(req)}
    ORDER BY given_on DESC, created_at DESC
    LIMIT ${limit}
  `;
  res.json({ donations });
});

donationsRouter.post('/', async (req, res) => {
  const body = createBody.parse(req.body);
  const [donation] = await sql`
    INSERT INTO donations (user_id, amount_minor, currency, cause, given_on)
    VALUES (${currentUserId(req)}, ${body.amountMinor}, ${body.currency}, ${body.cause}, ${body.givenOn})
    RETURNING id,
              amount_minor::text AS "amountMinor",
              currency::text AS currency,
              cause,
              given_on::text AS "givenOn"
  `;
  res.status(201).json({ donation });
});

donationsRouter.delete('/:id', async (req, res) => {
  const id = z.string().uuid().parse(req.params.id);
  const rows = await sql`
    DELETE FROM donations WHERE id = ${id} AND user_id = ${currentUserId(req)} RETURNING id
  `;
  if (rows.length === 0) throw notFound('Donation not found');
  res.status(204).end();
});
