import type { IconName } from '@/components/ui';

export type FeatureGroup = 'Worship' | 'Quran and dua' | 'Ramadan' | 'Give and share' | 'More';

export interface Feature {
  key: string;
  title: string;
  icon: IconName;
  href: string;
  group: FeatureGroup;
  tone: 'tint' | 'peach' | 'mint';
}

/** Single source of truth for navigation tiles: Home, All features and the side menu all read this. */
export const FEATURES: Feature[] = [
  { key: 'prayer-times', title: 'Prayer Times', icon: 'moon', href: '/prayer-times', group: 'Worship', tone: 'tint' },
  { key: 'qibla', title: 'Qibla', icon: 'compass', href: '/qibla', group: 'Worship', tone: 'peach' },
  { key: 'tasbih', title: 'Tasbih', icon: 'check', href: '/tasbih', group: 'Worship', tone: 'mint' },
  { key: 'daily-deeds', title: 'Daily Deeds', icon: 'list', href: '/daily-deeds', group: 'Worship', tone: 'tint' },
  { key: 'quran', title: 'Al-Quran', icon: 'book', href: '/quran', group: 'Quran and dua', tone: 'mint' },
  { key: 'khatm', title: 'Khatm Planner', icon: 'flame', href: '/khatm', group: 'Quran and dua', tone: 'peach' },
  { key: 'duas', title: 'Duas', icon: 'heart', href: '/duas', group: 'Quran and dua', tone: 'tint' },
  { key: 'names', title: '99 Names', icon: 'star', href: '/names', group: 'Quran and dua', tone: 'peach' },
  { key: 'schedule', title: 'Schedule', icon: 'calendar', href: '/schedule', group: 'Ramadan', tone: 'tint' },
  { key: 'timetable', title: 'Timetable', icon: 'clock', href: '/timetable', group: 'Ramadan', tone: 'peach' },
  { key: 'tracker', title: 'Tracker', icon: 'check', href: '/tracker', group: 'Ramadan', tone: 'mint' },
  { key: 'iftar', title: 'Iftar Mode', icon: 'sunset', href: '/iftar', group: 'Ramadan', tone: 'tint' },
  { key: 'mosques', title: 'Mosque Finder', icon: 'mosque', href: '/mosques', group: 'Give and share', tone: 'peach' },
  { key: 'charity', title: 'Charity', icon: 'heart', href: '/charity', group: 'Give and share', tone: 'mint' },
  { key: 'zakat', title: 'Zakat', icon: 'globe', href: '/zakat', group: 'Give and share', tone: 'tint' },
  { key: 'eid-card', title: 'Eid Cards', icon: 'share', href: '/eid-card', group: 'Give and share', tone: 'peach' },
  { key: 'hijri', title: 'Hijri Calendar', icon: 'calendar', href: '/hijri', group: 'More', tone: 'tint' },
  { key: 'settings', title: 'Settings', icon: 'settings', href: '/settings', group: 'More', tone: 'mint' },
];

/** Shown on the Home screen's category row. */
export const HOME_FEATURE_KEYS = ['prayer-times', 'mosques', 'quran', 'qibla', 'tasbih', 'zakat', 'tracker'];
