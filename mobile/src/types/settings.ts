/** Keep this in sync with api/src/routes/settings.ts */
import type { ReciterId } from '@/data/reciters';

export const CALC_METHODS = [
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
export type CalcMethod = (typeof CALC_METHODS)[number];

export type Madhab = 'shafi' | 'hanafi';

export const PRAYER_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;
export type PrayerKey = (typeof PRAYER_KEYS)[number];

export interface ManualLocation {
  lat: number;
  lng: number;
  label: string;
}

export interface AppSettings {
  onboarded: boolean;
  calcMethod: CalcMethod;
  madhab: Madhab;
  /** Shifts the Hijri date by -2..2 days to match local moon sighting. */
  hijriOffset: number;
  reminders: { adhan: boolean; suhoor: boolean; iftar: boolean; dua: boolean };
  prayerAlerts: Record<PrayerKey, boolean>;
  reciter: ReciterId;
  currency: string;
  /** Giving goal in minor units (kobo, cents). */
  charityGoalMinor: number;
  manualLocation: ManualLocation | null;
}

export const DEFAULT_SETTINGS: AppSettings = {
  onboarded: false,
  calcMethod: 'MuslimWorldLeague',
  madhab: 'shafi',
  hijriOffset: 0,
  reminders: { adhan: true, suhoor: true, iftar: true, dua: false },
  prayerAlerts: { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true },
  reciter: 'ar.alafasy',
  currency: 'NGN',
  charityGoalMinor: 10_000_000,
  manualLocation: null,
};
