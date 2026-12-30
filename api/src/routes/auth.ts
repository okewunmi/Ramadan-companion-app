import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import { sql } from '../db.js';
import { verifyGoogleIdToken } from '../lib/google.js';
import { createSession, revokeSession, rotateSession } from '../services/sessions.js';

export const authRouter = Router();

// Sign-in endpoints are a brute-force target, so they get a tighter limit.
authRouter.use(
  rateLimit({ windowMs: 15 * 60_000, limit: 40, standardHeaders: 'draft-7', legacyHeaders: false }),
);

const googleBody = z.object({ idToken: z.string().min(20) });
const refreshBody = z.object({ refreshToken: z.string().min(20) });

authRouter.post('/google', async (req, res) => {
  const { idToken } = googleBody.parse(req.body);
  const profile = await verifyGoogleIdToken(idToken);

  const [user] = await sql`
    INSERT INTO users (google_sub, email, name, picture)
    VALUES (${profile.sub}, ${profile.email}, ${profile.name}, ${profile.picture})
    ON CONFLICT (google_sub) DO UPDATE
      SET email = EXCLUDED.email,
          name = EXCLUDED.name,
          picture = EXCLUDED.picture,
          last_login_at = now()
    RETURNING id, email, name, picture
  `;

  const tokens = await createSession(user!.id as string, req.get('user-agent'));
  res.json({ user, ...tokens });
});

authRouter.post('/refresh', async (req, res) => {
  const { refreshToken } = refreshBody.parse(req.body);
  const tokens = await rotateSession(refreshToken, req.get('user-agent'));
  res.json(tokens);
});

authRouter.post('/logout', async (req, res) => {
  const { refreshToken } = refreshBody.parse(req.body);
  await revokeSession(refreshToken);
  res.status(204).end();
});
