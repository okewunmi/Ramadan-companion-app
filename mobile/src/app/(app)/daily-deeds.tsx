import { View } from 'react-native';
import { Card, ErrorView, ListRow, LoadingView, ProgressBar, Screen, ScreenHeader, Switch, Text } from '@/components/ui';
import { useDeeds } from '@/hooks/useDeeds';
import { DEED_KEYS, type DeedKey } from '@/types/api';
import { toDayKey } from '@/utils/date';

const DEED_LABELS: Record<DeedKey, string> = {
  fajr: 'Fajr prayer',
  dhuhr: 'Dhuhr prayer',
  asr: 'Asr prayer',
  maghrib: 'Maghrib prayer',
  isha: 'Isha prayer',
  taraweeh: 'Taraweeh',
  quran: 'Read Quran',
  dhikr: 'Morning and evening dhikr',
  charity: 'Give charity',
} as Record<DeedKey, string>;

export default function DailyDeedsScreen() {
  const today = toDayKey(new Date());
  const { byDay, toggle, isLoading, isError, refetch } = useDeeds(today, today);
  const done = byDay.get(today) ?? [];

  if (isLoading) return <Screen><ScreenHeader title="Daily Deeds" /><LoadingView /></Screen>;
  if (isError) return <Screen><ScreenHeader title="Daily Deeds" /><ErrorView message="Could not load today's deeds." onRetry={() => void refetch()} /></Screen>;

  return (
    <Screen scroll>
      <ScreenHeader title="Daily Deeds" />
      <Card tone="tint">
        <Text variant="heading">{done.length} of {DEED_KEYS.length} done today</Text>
        <View style={{ marginTop: 8 }}>
          <ProgressBar value={done.length / DEED_KEYS.length} />
        </View>
      </Card>
      <Card padding={0} style={{ marginTop: 16, overflow: 'hidden' }}>
        {DEED_KEYS.map((key, i) => (
          <ListRow
            key={key}
            borderTop={i > 0}
            title={DEED_LABELS[key] ?? key}
            right={<Switch label={DEED_LABELS[key] ?? key} value={done.includes(key)} onValueChange={() => toggle(today, key)} />}
          />
        ))}
      </Card>
    </Screen>
  );
}
