import { View } from 'react-native';
import { Card, ErrorView, LoadingView, Screen, ScreenHeader, Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { useFasts } from '@/hooks/useFasts';
import { useRamadan } from '@/hooks/useRamadan';
import { toDayKey } from '@/utils/date';
import type { FastStatus } from '@/types/api';
import { Pressable } from 'react-native';

const NEXT: Record<string, FastStatus | null> = { none: 'fasted', fasted: 'missed', missed: 'excused', excused: null };

export default function TrackerScreen() {
  const { colors } = useTheme();
  const r = useRamadan();
  const { byDay, setStatus, isLoading, isError, refetch } = useFasts(r.from, r.to);

  const counts = { fasted: 0, missed: 0, excused: 0 };
  byDay.forEach((s) => (counts[s] += 1));

  const color = (s: FastStatus | undefined) =>
    s === 'fasted' ? colors.mintText : s === 'missed' ? colors.danger : s === 'excused' ? colors.goldStrong : colors.tint;

  if (isLoading) return <Screen><ScreenHeader title="Ramadan Tracker" /><LoadingView /></Screen>;
  if (isError) return <Screen><ScreenHeader title="Ramadan Tracker" /><ErrorView message="Could not load your fasting log." onRetry={() => void refetch()} /></Screen>;

  return (
    <Screen scroll>
      <ScreenHeader title="Ramadan Tracker" />
      <Text variant="caption" color="textMuted" style={{ marginBottom: 12 }}>
        Ramadan {r.year} AH. Tap a day to cycle: fasted, missed, excused, clear.
      </Text>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Card tone="mint" style={{ flex: 1 }}><Text variant="title" color="mintText">{counts.fasted}</Text><Text variant="caption" color="mintText">Fasted</Text></Card>
        <Card tone="peach" style={{ flex: 1 }}><Text variant="title" color="peachText">{counts.excused}</Text><Text variant="caption" color="peachText">Excused</Text></Card>
        <Card tone="tint" style={{ flex: 1 }}><Text variant="title" color="danger">{counts.missed}</Text><Text variant="caption" color="textMuted">Missed</Text></Card>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
        {r.days.map((d, i) => {
          const key = toDayKey(d);
          const s = byDay.get(key);
          const isToday = key === toDayKey(new Date());
          return (
            <Pressable
              key={key}
              accessibilityRole="button"
              accessibilityLabel={`Ramadan day ${i + 1}, ${s ?? 'not logged'}`}
              onPress={() => setStatus(key, NEXT[s ?? 'none'] ?? null)}
              style={{
                width: '12.5%',
                minWidth: 40,
                aspectRatio: 1,
                borderRadius: 14,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: color(s),
                borderWidth: isToday ? 2 : 0,
                borderColor: colors.primary,
              }}
            >
              <Text variant="label" style={{ color: s ? '#FFFFFF' : colors.text }}>{i + 1}</Text>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
