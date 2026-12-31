import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import * as Location from 'expo-location';
import { useSettings } from '@/context/SettingsContext';
import { getJSON, setJSON, StorageKeys } from '@/services/storage';
import { DEFAULT_COORDS, type Coords } from '@/utils/prayer';

type Permission = 'unknown' | 'granted' | 'denied';

interface LocationValue {
  coords: Coords;
  /** Human-readable place name, e.g. "Lagos, Nigeria". */
  label: string;
  permission: Permission;
  /** True while we are showing the fallback city because no real location is known yet. */
  usingDefault: boolean;
  requestPermission: () => Promise<boolean>;
  refresh: () => Promise<void>;
}

const LocationContext = createContext<LocationValue | null>(null);

interface Stored {
  coords: Coords;
  label: string;
}

const DEFAULT_LABEL = 'Lagos, Nigeria';

export function LocationProvider({ children }: { children: ReactNode }) {
  const { settings } = useSettings();
  const [device, setDevice] = useState<Stored | null>(null);
  const [permission, setPermission] = useState<Permission>('unknown');

  const refresh = useCallback(async () => {
    try {
      const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const coords = { latitude: position.coords.latitude, longitude: position.coords.longitude };

      let label = '';
      try {
        const [place] = await Location.reverseGeocodeAsync(coords);
        label = [place?.city ?? place?.subregion, place?.country].filter(Boolean).join(', ');
      } catch {
        // Reverse geocoding is a nicety. Prayer times only need coordinates.
      }

      const stored: Stored = { coords, label: label || 'Current location' };
      setDevice(stored);
      void setJSON(StorageKeys.lastLocation, stored);
    } catch {
      // No fix available. Keep the last known location.
    }
  }, []);

  useEffect(() => {
    (async () => {
      const cached = await getJSON<Stored>(StorageKeys.lastLocation);
      if (cached) setDevice(cached);

      const { status } = await Location.getForegroundPermissionsAsync();
      if (status === 'granted') {
        setPermission('granted');
        void refresh();
      } else {
        setPermission(status === 'denied' ? 'denied' : 'unknown');
      }
    })();
  }, [refresh]);

  const requestPermission = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    const granted = status === 'granted';
    setPermission(granted ? 'granted' : 'denied');
    if (granted) await refresh();
    return granted;
  }, [refresh]);

  const manual = settings.manualLocation;

  const value = useMemo<LocationValue>(() => {
    if (manual) {
      return {
        coords: { latitude: manual.lat, longitude: manual.lng },
        label: manual.label,
        permission,
        usingDefault: false,
        requestPermission,
        refresh,
      };
    }
    return {
      coords: device?.coords ?? DEFAULT_COORDS,
      label: device?.label ?? DEFAULT_LABEL,
      permission,
      usingDefault: !device,
      requestPermission,
      refresh,
    };
  }, [manual, device, permission, requestPermission, refresh]);

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useLocation(): LocationValue {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useLocation must be used inside <LocationProvider>');
  return ctx;
}
