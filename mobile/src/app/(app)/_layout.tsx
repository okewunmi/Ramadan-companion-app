import { Stack } from 'expo-router';

/** All signed-in screens. Feature screens are pushed on top of the tabs. */
export default function AppLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
