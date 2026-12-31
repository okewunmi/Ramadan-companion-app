import { useEffect } from 'react';
import { View } from 'react-native';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { ArabicText, Screen, ScreenHeader, Text } from '@/components/ui';
import { usePrayer } from '@/context/PrayerContext';
import { useTheme } from '@/context/ThemeContext';
import { useNow } from '@/hooks/useNow';
import { formatCountdown, formatTime } from '@/utils/date';

/** Full-screen countdown to Iftar that keeps the screen awake while open. */
export default function IftarModeScreen() {
  const { colors } = useTheme();
  const { today } = usePrayer();
  const now = useNow(1000);

  useEffect(() => {
    void activateKeepAwakeAsync('iftar-mode');
    return () => void deactivateKeepAwake('iftar-mode');
  }, []);

  const ms = today.maghrib.getTime() - now.getTime();
  const done = ms <= 0;

  return (
    <Screen background={colors.deep} edges={['top', 'bottom']}>
      <ScreenHeader title="Iftar Mode" onDark />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 }}>
        <Text variant="body" color="onDeep">{done ? 'It is time to break your fast' : 'Time until Iftar'}</Text>
        <Text variant="display" color="onDeep" style={{ fontSize: 64, lineHeight: 72 }} accessibilityLiveRegion="polite">
          {done ? '00:00:00' : formatCountdown(ms)}
        </Text>
        <Text variant="bodyStrong" color="gold">Maghrib at {formatTime(today.maghrib)}</Text>
        {done ? (
          <View style={{ marginTop: 24, paddingHorizontal: 12 }}>
            <ArabicText size={28} color="gold" align="center">ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ</ArabicText>
          </View>
        ) : null}
      </View>
    </Screen>
  );
}
