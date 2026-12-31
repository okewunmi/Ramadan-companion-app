import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useLocation } from '@/context/LocationContext';
import { useSettings } from '@/context/SettingsContext';
import { useNow } from '@/hooks/useNow';
import { toDayKey } from '@/utils/date';
import { toHijri, type HijriDate } from '@/utils/hijri';
import {
  computeDay,
  currentPrayerAt,
  nextPrayerAfter,
  prayerEntries,
  type DayTimes,
  type PrayerEntry,
} from '@/utils/prayer';
import type { PrayerKey } from '@/types/settings';

interface PrayerValue {
  /** Today's times: Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha. */
  today: DayTimes;
  /** Today's five prayers as a list. */
  entries: PrayerEntry[];
  /** Times for any date (used by schedule, timetable and reminders). */
  timesFor: (date: Date) => DayTimes;
  /** Today's Hijri date, with the user's offset applied. */
  hijriToday: HijriDate;
}

const PrayerContext = createContext<PrayerValue | null>(null);

export function PrayerProvider({ children }: { children: ReactNode }) {
  const { coords } = useLocation();
  const { settings } = useSettings();
  const { calcMethod, madhab, hijriOffset } = settings;

  // Re-compute "today" when the date rolls over, without re-rendering every second.
  const [dayKey, setDayKey] = useState(() => toDayKey(new Date()));
  useEffect(() => {
    const id = setInterval(() => {
      const key = toDayKey(new Date());
      setDayKey((prev) => (prev === key ? prev : key));
    }, 30_000);
    return () => clearInterval(id);
  }, []);

  const timesFor = useCallback(
    (date: Date) => computeDay(coords, date, calcMethod, madhab),
    [coords, calcMethod, madhab],
  );

  const value = useMemo<PrayerValue>(() => {
    const now = new Date();
    const today = timesFor(now);
    return { today, entries: prayerEntries(today), timesFor, hijriToday: toHijri(now, hijriOffset) };
    // dayKey is intentionally a dependency: it changes when the date changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timesFor, hijriOffset, dayKey]);

  return <PrayerContext.Provider value={value}>{children}</PrayerContext.Provider>;
}

export function usePrayer(): PrayerValue {
  const ctx = useContext(PrayerContext);
  if (!ctx) throw new Error('usePrayer must be used inside <PrayerProvider>');
  return ctx;
}

/**
 * Next prayer plus a live clock. Only components that call this re-render each second,
 * not the whole app.
 */
export function useNextPrayer(tickMs = 1000): { next: PrayerEntry; current: PrayerKey | null; msRemaining: number; now: Date } {
  const { coords } = useLocation();
  const { settings } = useSettings();
  const { today } = usePrayer();
  const now = useNow(tickMs);

  return useMemo(() => {
    const next = nextPrayerAfter(coords, now, settings.calcMethod, settings.madhab);
    return {
      next,
      current: currentPrayerAt(today, now),
      msRemaining: next.time.getTime() - now.getTime(),
      now,
    };
  }, [coords, now, settings.calcMethod, settings.madhab, today]);
}
