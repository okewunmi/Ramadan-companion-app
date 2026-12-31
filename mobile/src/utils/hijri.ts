import { addDays, startOfDay } from './date';

/**
 * Tabular (arithmetical) Islamic calendar. It can differ by a day from local moon sighting,
 * which is why Settings has a Hijri offset of -2 to +2 days.
 */

export interface HijriDate {
  year: number;
  month: number; // 1-12
  day: number;
}

export const HIJRI_MONTHS = [
  'Muharram',
  'Safar',
  'Rabi’ al-awwal',
  'Rabi’ al-thani',
  'Jumada al-awwal',
  'Jumada al-thani',
  'Rajab',
  'Sha’ban',
  'Ramadan',
  'Shawwal',
  'Dhu al-Qi’dah',
  'Dhu al-Hijjah',
] as const;

export const RAMADAN = 9;

function julianDayNumber(y: number, m: number, d: number): number {
  if (m < 3) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524;
}

export function toHijri(date: Date, offsetDays = 0): HijriDate {
  const shifted = addDays(date, offsetDays);
  const jd = julianDayNumber(shifted.getFullYear(), shifted.getMonth() + 1, shifted.getDate());

  let l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
    Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l =
    l -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l) / 709);
  const day = l - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;
  return { year, month, day };
}

export function formatHijri(h: HijriDate): string {
  return `${h.day} ${HIJRI_MONTHS[h.month - 1]}, ${h.year} AH`;
}

/** Finds the Gregorian date of the 1st of a Hijri month, searching around `near`. */
export function firstOfHijriMonth(year: number, month: number, near: Date, offsetDays = 0): Date {
  const start = startOfDay(near);
  for (let i = 0; i <= 420; i++) {
    for (const sign of [1, -1]) {
      const candidate = addDays(start, i * sign);
      const h = toHijri(candidate, offsetDays);
      if (h.year === year && h.month === month && h.day === 1) return candidate;
    }
  }
  return start;
}

/** The Ramadan the user is in, or the next one coming up. */
export function currentOrNextRamadan(today: Date, offsetDays = 0): { year: number; start: Date; isNow: boolean; dayOfRamadan: number } {
  const h = toHijri(today, offsetDays);
  const year = h.month > RAMADAN ? h.year + 1 : h.year;
  const start = firstOfHijriMonth(year, RAMADAN, today, offsetDays);
  const days = Math.floor((startOfDay(today).getTime() - start.getTime()) / 86_400_000);
  const isNow = h.year === year && h.month === RAMADAN;
  return { year, start, isNow, dayOfRamadan: isNow ? days + 1 : 0 };
}

/** Number of days in a Hijri month (29 or 30). */
export function hijriMonthLength(year: number, month: number, near: Date, offsetDays = 0): number {
  const first = firstOfHijriMonth(year, month, near, offsetDays);
  const nextYear = month === 12 ? year + 1 : year;
  const nextMonth = month === 12 ? 1 : month + 1;
  const nextFirst = firstOfHijriMonth(nextYear, nextMonth, addDays(first, 30), offsetDays);
  return Math.round((nextFirst.getTime() - first.getTime()) / 86_400_000);
}
