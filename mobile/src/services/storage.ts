import AsyncStorage from '@react-native-async-storage/async-storage';

/** Small typed wrapper over AsyncStorage for non-sensitive JSON values. */
export async function getJSON<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export async function setJSON<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage failures should never crash the UI. The value just will not persist.
  }
}

export async function removeKey(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch {
    // ignore
  }
}

/** All storage keys in one place so they are easy to audit and clear on sign-out. */
export const StorageKeys = {
  themePreference: 'theme.preference',
  settings: 'settings.v1',
  authUser: 'auth.user',
  lastLocation: 'location.last',
  tasbih: 'tasbih.v1',
  quranLastRead: 'quran.lastRead',
} as const;
