import { useCallback, useEffect, useRef, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { getJSON, setJSON, StorageKeys } from '@/services/storage';

export const TASBIH_PRESETS = [
  { label: 'SubhanAllah', target: 33 },
  { label: 'Alhamdulillah', target: 33 },
  { label: 'Allahu Akbar', target: 34 },
  { label: 'Free count', target: 100 },
] as const;

interface Stored {
  presetIndex: number;
  count: number;
}

/** Counter that survives app restarts and gives haptic feedback, with a stronger buzz when the target is reached. */
export function useTasbih() {
  const [state, setState] = useState<Stored>({ presetIndex: 0, count: 0 });
  const loaded = useRef(false);

  useEffect(() => {
    void getJSON<Stored>(StorageKeys.tasbih).then((saved) => {
      if (saved && TASBIH_PRESETS[saved.presetIndex]) setState(saved);
      loaded.current = true;
    });
  }, []);

  useEffect(() => {
    if (loaded.current) void setJSON(StorageKeys.tasbih, state);
  }, [state]);

  const preset = TASBIH_PRESETS[state.presetIndex]!;

  const increment = useCallback(() => {
    setState((s) => {
      const target = TASBIH_PRESETS[s.presetIndex]!.target;
      const count = s.count + 1;
      if (count >= target) {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        return { ...s, count: 0 };
      }
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      return { ...s, count };
    });
  }, []);

  const reset = useCallback(() => setState((s) => ({ ...s, count: 0 })), []);
  const selectPreset = useCallback((presetIndex: number) => setState({ presetIndex, count: 0 }), []);

  return { preset, presetIndex: state.presetIndex, count: state.count, increment, reset, selectPreset };
}
