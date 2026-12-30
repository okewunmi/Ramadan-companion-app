import { z } from 'zod';

/** YYYY-MM-DD calendar date. */
export const dayString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD');

/** Query params for range endpoints. Capped so one request cannot scan years of data. */
export const rangeQuery = z
  .object({ from: dayString, to: dayString })
  .refine((v) => v.from <= v.to, 'from must be on or before to')
  .refine((v) => {
    const days = (Date.parse(v.to) - Date.parse(v.from)) / 86_400_000;
    return days <= 400;
  }, 'Range is too large (max 400 days)');
