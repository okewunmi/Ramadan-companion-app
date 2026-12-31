import { useMemo } from 'react';
import { useSettings } from '@/context/SettingsContext';
import { addDays, toDayKey } from '@/utils/date';
import { currentOrNextRamadan, hijriMonthLength, RAMADAN } from '@/utils/hijri';

/** The current (or next) Ramadan as a list of dates, with today's position in it. */
export function useRamadan() {
  const { settings } = useSettings();
  return useMemo(() => {
    const now = new Date();
    const r = currentOrNextRamadan(now, settings.hijriOffset);
    const length = hijriMonthLength(r.year, RAMADAN, r.start, settings.hijriOffset);
    const days = Array.from({ length }, (_, i) => addDays(r.start, i));
    return {
      year: r.year,
      isNow: r.isNow,
      dayOfRamadan: r.dayOfRamadan,
      days,
      from: toDayKey(days[0]!),
      to: toDayKey(days[length - 1]!),
    };
  }, [settings.hijriOffset]);
}
