import { CalculationMethod, Coordinates, Madhab as AdhanMadhab, PrayerTimes, Qibla } from 'adhan';
import type { CalcMethod, Madhab, PrayerKey } from '@/types/settings';
import { addDays } from './date';

export interface Coords {
  latitude: number;
  longitude: number;
}

export interface DayTimes {
  fajr: Date;
  sunrise: Date;
  dhuhr: Date;
  asr: Date;
  maghrib: Date;
  isha: Date;
}

export interface PrayerEntry {
  key: PrayerKey;
  label: string;
  time: Date;
}

export const PRAYER_LABELS: Record<PrayerKey, string> = {
  fajr: 'Fajr',
  dhuhr: 'Dhuhr',
  asr: 'Asr',
  maghrib: 'Maghrib',
  isha: 'Isha',
};

/** Lagos, Nigeria. Used until the device location is known. */
export const DEFAULT_COORDS: Coords = { latitude: 6.5244, longitude: 3.3792 };

export function computeDay(coords: Coords, date: Date, method: CalcMethod, madhab: Madhab): DayTimes {
  const params = CalculationMethod[method]();
  params.madhab = madhab === 'hanafi' ? AdhanMadhab.Hanafi : AdhanMadhab.Shafi;
  const t = new PrayerTimes(new Coordinates(coords.latitude, coords.longitude), date, params);
  return { fajr: t.fajr, sunrise: t.sunrise, dhuhr: t.dhuhr, asr: t.asr, maghrib: t.maghrib, isha: t.isha };
}

/** The five daily prayers in order (sunrise is not a prayer). */
export function prayerEntries(day: DayTimes): PrayerEntry[] {
  return (['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const).map((key) => ({
    key,
    label: PRAYER_LABELS[key],
    time: day[key],
  }));
}

/** The next prayer after `now`. After Isha it is tomorrow's Fajr. */
export function nextPrayerAfter(coords: Coords, now: Date, method: CalcMethod, madhab: Madhab): PrayerEntry {
  const today = prayerEntries(computeDay(coords, now, method, madhab));
  const upcoming = today.find((p) => p.time.getTime() > now.getTime());
  if (upcoming) return upcoming;
  const tomorrow = prayerEntries(computeDay(coords, addDays(now, 1), method, madhab));
  return tomorrow[0]!;
}

/** The prayer whose time has started most recently, or null before Fajr. */
export function currentPrayerAt(day: DayTimes, now: Date): PrayerKey | null {
  const started = prayerEntries(day).filter((p) => p.time.getTime() <= now.getTime());
  return started.length ? started[started.length - 1]!.key : null;
}

/** Compass bearing from north (degrees, clockwise) towards the Kaaba. */
export function qiblaBearing(coords: Coords): number {
  return Qibla(new Coordinates(coords.latitude, coords.longitude));
}
