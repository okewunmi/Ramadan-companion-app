import { Stack } from 'expo-router';
import { ReminderSync } from '@/components/layout/ReminderSync';
import { configureNotifications } from '@/services/notifications';

configureNotifications();

/** All signed-in screens. Feature screens are pushed on top of the tabs. */
export default function AppLayout() {
  return (
    <>
      <ReminderSync />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
