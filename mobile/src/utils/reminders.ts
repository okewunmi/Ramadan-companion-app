import type { AppSettings } from '@/types/settings';
import { PRAYER_KEYS } from '@/types/settings';
import { addDays } from './date';
import { PRAYER_LABELS, type DayTimes } from './prayer';

export interface Reminder {
  id: string;
  at: Date;
  title: string;
  body: string;
}

/** iOS keeps at most 64 pending local notifications, so we stay below that. */
export const MAX_REMINDERS = 60;
const DAYS_AHEAD = 7;
const SEHRI_LEAD_MIN = 30;
const IFTAR_LEAD_MIN = 10;

const minutesBefore = (d: Date, m: number) => new Date(d.getTime() - m * 60_000);

/** Pure function: turns settings and prayer times into the list of reminders to schedule. */
export function buildReminders(
  timesFor: (date: Date) => DayTimes,
  settings: Pick<AppSettings, 'reminders' | 'prayerAlerts'>,
  now: Date,
): Reminder[] {
  const out: Reminder[] = [];

  for (let i = 0; i < DAYS_AHEAD; i++) {
    const day = addDays(now, i);
    const t = timesFor(day);
    const stamp = `${day.getFullYear()}-${day.getMonth() + 1}-${day.getDate()}`;

    if (settings.reminders.adhan) {
      for (const key of PRAYER_KEYS) {
        if (!settings.prayerAlerts[key]) continue;
        out.push({ id: `${stamp}-${key}`, at: t[key], title: `${PRAYER_LABELS[key]} time`, body: `It is time for ${PRAYER_LABELS[key]}.` });
      }
    }
    if (settings.reminders.suhoor) {
      out.push({ id: `${stamp}-sehri`, at: minutesBefore(t.fajr, SEHRI_LEAD_MIN), title: 'Sehri ends soon', body: `Fajr is in ${SEHRI_LEAD_MIN} minutes. Finish your meal and make your intention.` });
    }
    if (settings.reminders.iftar) {
      out.push({ id: `${stamp}-iftar`, at: minutesBefore(t.maghrib, IFTAR_LEAD_MIN), title: 'Iftar soon', body: `Maghrib is in ${IFTAR_LEAD_MIN} minutes. Time to make dua.` });
    }
    if (settings.reminders.dua) {
      out.push({ id: `${stamp}-dua`, at: new Date(t.maghrib.getTime() - 60_000), title: 'Dua before Iftar', body: 'The fasting person\'s dua at the time of breaking fast is answered.' });
    }
  }

  return out
    .filter((r) => r.at.getTime() > now.getTime() + 5_000)
    .sort((a, b) => a.at.getTime() - b.at.getTime())
    .slice(0, MAX_REMINDERS);
}
