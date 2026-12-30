import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useAuth } from '@/context/AuthContext';
import { settingsApi } from '@/services/endpoints';
import { getJSON, removeKey, setJSON, StorageKeys } from '@/services/storage';
import { DEFAULT_SETTINGS, type AppSettings } from '@/types/settings';

interface SettingsValue {
  settings: AppSettings;
  /** True once local settings (and, when signed in, the server copy) have been loaded. */
  ready: boolean;
  /** Merge a patch. For nested objects (reminders, prayerAlerts) pass the full object. */
  update: (patch: Partial<AppSettings>) => void;
}

const SettingsContext = createContext<SettingsValue | null>(null);

const SYNC_DELAY_MS = 800;

function merge(base: AppSettings, patch: Partial<AppSettings>): AppSettings {
  return {
    ...base,
    ...patch,
    reminders: { ...base.reminders, ...patch.reminders },
    prayerAlerts: { ...base.prayerAlerts, ...patch.prayerAlerts },
  };
}

/**
 * Local-first settings: changes apply instantly and are saved on the device.
 * When signed in they are also pushed to the API (debounced) so they follow the user
 * to a new phone. The server copy wins when the app first loads after sign-in.
 */
export function SettingsProvider({ children }: { children: ReactNode }) {
  const { status, user } = useAuth();
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [localLoaded, setLocalLoaded] = useState(false);
  const [remoteLoaded, setRemoteLoaded] = useState(false);

  const latest = useRef(settings);
  const pending = useRef<Partial<AppSettings>>({});
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const apply = useCallback((next: AppSettings) => {
    latest.current = next;
    setSettings(next);
    void setJSON(StorageKeys.settings, next);
  }, []);

  // 1. Load what is stored on this device.
  useEffect(() => {
    getJSON<Partial<AppSettings>>(StorageKeys.settings).then((stored) => {
      if (stored) {
        latest.current = merge(DEFAULT_SETTINGS, stored);
        setSettings(latest.current);
      }
      setLocalLoaded(true);
    });
  }, []);

  // 2. After sign-in, pull the server copy once and merge it in.
  useEffect(() => {
    if (status === 'signedOut') {
      // New person may use this device next: reset to defaults.
      pending.current = {};
      if (timer.current) clearTimeout(timer.current);
      latest.current = DEFAULT_SETTINGS;
      setSettings(DEFAULT_SETTINGS);
      void removeKey(StorageKeys.settings);
      setRemoteLoaded(false);
      return;
    }
    if (status !== 'signedIn' || !localLoaded) return;

    let alive = true;
    settingsApi
      .get()
      .then(({ settings: remote }) => {
        if (alive) apply(merge(latest.current, remote));
      })
      .catch(() => {
        // Offline or server error: keep working with local settings.
      })
      .finally(() => {
        if (alive) setRemoteLoaded(true);
      });

    return () => {
      alive = false;
    };
  }, [status, user?.id, localLoaded, apply]);

  const flush = useCallback(() => {
    const patch = pending.current;
    pending.current = {};
    if (Object.keys(patch).length === 0) return;
    settingsApi.put(patch).catch(() => {
      // Put the patch back so the next change retries it.
      pending.current = { ...patch, ...pending.current };
    });
  }, []);

  const update = useCallback(
    (patch: Partial<AppSettings>) => {
      apply(merge(latest.current, patch));
      if (status === 'signedIn') {
        pending.current = { ...pending.current, ...patch };
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(flush, SYNC_DELAY_MS);
      }
    },
    [apply, flush, status],
  );

  const ready = localLoaded && (status !== 'signedIn' || remoteLoaded);

  const value = useMemo<SettingsValue>(() => ({ settings, ready, update }), [settings, ready, update]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside <SettingsProvider>');
  return ctx;
}
