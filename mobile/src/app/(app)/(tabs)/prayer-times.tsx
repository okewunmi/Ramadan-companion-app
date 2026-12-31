import { View } from 'react-native';
import { PrayerRow } from '@/components/prayer/PrayerRow';
import { Card, Icon, Screen, ScreenHeader, Text } from '@/components/ui';
import { useLocation } from '@/context/LocationContext';
import { useNextPrayer, usePrayer } from '@/context/PrayerContext';
import { useSettings } from '@/context/SettingsContext';
import { useTheme } from '@/context/ThemeContext';
import { formatCountdown, formatDate, formatTime } from '@/utils/date';
import { formatHijri } from '@/utils/hijri';

export default function PrayerTimesScreen() {
  const { colors } = useTheme();
  const { entries, today, hijriToday } = usePrayer();
  const { next, msRemaining, now } = useNextPrayer();
  const { label, usingDefault } = useLocation();
  const { settings, update } = useSettings();

  return (
    <Screen scroll>
      <ScreenHeader title="Prayer Times" hideBack />

      <Card tone="deep" radius={28} padding={20}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icon name="pin" size={16} color={colors.gold} />
          <Text variant="caption" color="onDeep" numberOfLines={1} style={{ flex: 1 }}>
            {label}
            {usingDefault ? ' (default, enable location for accuracy)' : ''}
          </Text>
        </View>
        <Text variant="caption" color="onDeep" style={{ marginTop: 12, opacity: 0.8 }}>
          Next: {next.label} at {formatTime(next.time)}
        </Text>
        <Text variant="display" color="onDeep" accessibilityLabel={`Time remaining ${formatCountdown(msRemaining)}`}>
          {formatCountdown(msRemaining)}
        </Text>
        <Text variant="caption" color="gold" style={{ marginTop: 8 }}>
          {formatDate(now)}  •  {formatHijri(hijriToday)}
        </Text>
      </Card>

      <Card padding={0} style={{ marginTop: 16, overflow: 'hidden' }}>
        {entries.map((entry, i) => (
          <PrayerRow
            key={entry.key}
            entry={entry}
            borderTop={i > 0}
            isNext={entry.key === next.key}
            alertOn={settings.prayerAlerts[entry.key]}
            onToggleAlert={(value) => update({ prayerAlerts: { ...settings.prayerAlerts, [entry.key]: value } })}
          />
        ))}
      </Card>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}>
        <Card tone="peach" style={{ flex: 1 }}>
          <Text variant="caption" color="peachText">Sunrise</Text>
          <Text variant="title" color="peachText">{formatTime(today.sunrise)}</Text>
        </Card>
        <Card tone="mint" style={{ flex: 1 }}>
          <Text variant="caption" color="mintText">Method</Text>
          <Text variant="bodyStrong" color="mintText" numberOfLines={1}>{settings.calcMethod}</Text>
        </Card>
      </View>
      <Text variant="caption" color="textMuted" style={{ marginTop: 12 }}>
        Times are calculated on your device. Change the method, madhab or location in Settings.
      </Text>
    </Screen>
  );
}
