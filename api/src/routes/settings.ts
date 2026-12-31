import { Router } from 'express';
import { z } from 'zod';
import { sql } from '../db.js';
import { currentUserId } from '../middleware/auth.js';

export const settingsRouter = Router();

const calcMethods = [
  'MuslimWorldLeague',
  'Egyptian',
  'Karachi',
  'UmmAlQura',
  'Dubai',
  'MoonsightingCommittee',
  'NorthAmerica',
  'Kuwait',
  'Qatar',
  'Singapore',
  'Tehran',
  'Turkey',
] as const;

const reciters = [
  'ar.alafasy',
  'ar.husary',
  'ar.minshawi',
  'ar.minshawimujawwad',
  'ar.sudais',
  'ar.shuraim',
  'ar.abdulbasit',
  'ar.abdulbasitmujawwad',
  'ar.ajamy',
  'ar.muhammadayoub',
  'ar.hudhaify',
  'ar.muhammadjibreel',
  'ar.parhizgar',
] as const;

const bool = z.boolean();

/** Keep this in sync with mobile/src/types/settings.ts */
const settingsSchema = z
  .object({
    onboarded: bool,
    calcMethod: z.enum(calcMethods),
    madhab: z.enum(['shafi', 'hanafi']),
    hijriOffset: z.number().int().min(-2).max(2),
    reminders: z.object({ adhan: bool, suhoor: bool, iftar: bool, dua: bool }),
    prayerAlerts: z.object({ fajr: bool, dhuhr: bool, asr: bool, maghrib: bool, isha: bool }),
    reciter: z.enum(reciters),
    currency: z.string().length(3),
    charityGoalMinor: z.number().int().min(0).max(1_000_000_000_000),
    manualLocation: z
      .object({
        lat: z.number().min(-90).max(90),
        lng: z.number().min(-180).max(180),
        label: z.string().max(120),
      })
      .nullable(),
  })
  .partial()
  .strict();

settingsRouter.get('/', async (req, res) => {
  const [row] = await sql`SELECT data FROM user_settings WHERE user_id = ${currentUserId(req)}`;
  res.json({ settings: row?.data ?? {} });
});

/** Partial update: top-level keys in the body replace the same keys in storage. */
settingsRouter.put('/', async (req, res) => {
  const patch = settingsSchema.parse(req.body);
  const [row] = await sql`
    INSERT INTO user_settings (user_id, data)
    VALUES (${currentUserId(req)}, ${JSON.stringify(patch)}::jsonb)
    ON CONFLICT (user_id) DO UPDATE
      SET data = user_settings.data || EXCLUDED.data, updated_at = now()
    RETURNING data
  `;
  res.json({ settings: row!.data });
});
