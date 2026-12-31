import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import type { Reminder } from '@/utils/reminders';

const CHANNEL_ID = 'reminders';

/** Show notifications even while the app is open. Call once at start-up. */
export function configureNotifications() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export async function ensureChannel() {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: 'Prayer and Ramadan reminders',
    importance: Notifications.AndroidImportance.HIGH,
  });
}

export async function hasPermission(): Promise<boolean> {
  const p = await Notifications.getPermissionsAsync();
  return p.granted;
}

export async function requestPermission(): Promise<boolean> {
  const p = await Notifications.requestPermissionsAsync();
  return p.granted;
}

/** Replaces every pending local notification with the given reminders. */
export async function scheduleReminders(reminders: Reminder[]) {
  await ensureChannel();
  await Notifications.cancelAllScheduledNotificationsAsync();
  for (const r of reminders) {
    await Notifications.scheduleNotificationAsync({
      identifier: r.id,
      content: { title: r.title, body: r.body },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: r.at, channelId: CHANNEL_ID },
    });
  }
}

export const cancelAllReminders = () => Notifications.cancelAllScheduledNotificationsAsync();
