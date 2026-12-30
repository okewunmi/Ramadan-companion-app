export interface User {
  id: string;
  email: string;
  name: string | null;
  picture: string | null;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export const DEED_KEYS = [
  'fajr',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
  'taraweeh',
  'quran',
  'dhikr',
  'charity',
] as const;
export type DeedKey = (typeof DEED_KEYS)[number];

export interface DeedEntry {
  day: string;
  done: DeedKey[];
}

export type FastStatus = 'fasted' | 'missed' | 'excused';

export interface FastEntry {
  day: string;
  status: FastStatus;
}

export interface KhatmPlan {
  goalDays: number;
  startedOn: string;
  pagesRead: number;
}

export type DonationCause = 'feed' | 'zakat_fitr' | 'water' | 'other';

export interface Donation {
  id: string;
  amountMinor: string;
  currency: string;
  cause: DonationCause;
  givenOn: string;
}
