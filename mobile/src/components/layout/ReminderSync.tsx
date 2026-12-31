import { useEffect } from 'react';
import { useLocation } from '@/context/LocationContext';
import { usePrayer } from '@/context/PrayerContext';
import { useSettings } from '@/context/SettingsContext';
import { cancelAllReminders, hasPermission, scheduleReminders } from '@/services/notifications';
import { toDayKey } from '@/utils/date';
import { buildReminders } from '@/utils/reminders';

/**
 * Renders nothing. Keeps the device's scheduled notifications in step with settings, location and the date,
 * so reminders keep working with no server push and no internet.
 */
export function ReminderSync() {
  const { timesFor } = usePrayer();
  const { settings } = useSettings();
  const { coords } = useLocation();
  const day = toDayKey(new Date());

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      if (!(await hasPermission()) || cancelled) return;
      await scheduleReminders(buildReminders(timesFor, settings, new Date()));
    })();
    return () => {
      cancelled = true;
    };
  }, [timesFor, settings.reminders, settings.prayerAlerts, coords.latitude, coords.longitude, day]);

  // Leaving the signed-in area (sign out or account deletion) clears the device's reminders.
  useEffect(() => () => void cancelAllReminders(), []);

  return null;
}
