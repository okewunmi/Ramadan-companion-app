import { FlatList, View } from 'react-native';
import { Card, Screen, ScreenHeader, Text } from '@/components/ui';
import { usePrayer } from '@/context/PrayerContext';
import { useTheme } from '@/context/ThemeContext';
import { useRamadan } from '@/hooks/useRamadan';
import { formatDate, formatTime, isSameDay } from '@/utils/date';

export default function TimetableScreen() {
  const { colors } = useTheme();
  const { timesFor } = usePrayer();
  const r = useRamadan();
  const today = new Date();

  return (
    <Screen padded={false}>
      <View style={{ paddingHorizontal: 24 }}>
        <ScreenHeader title="Timetable" />
        <View style={{ flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 8 }}>
          <Text variant="label" color="textMuted" style={{ flex: 1 }}>DAY</Text>
          <Text variant="label" color="textMuted" style={{ width: 80, textAlign: 'right' }}>SEHRI</Text>
          <Text variant="label" color="textMuted" style={{ width: 80, textAlign: 'right' }}>IFTAR</Text>
        </View>
      </View>
      <FlatList
        data={r.days}
        keyExtractor={(d) => d.toISOString()}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24, gap: 8 }}
        initialNumToRender={15}
        renderItem={({ item, index }) => {
          const t = timesFor(item);
          const isToday = isSameDay(item, today);
          return (
            <Card tone={isToday ? 'tint' : 'surface'} padding={14} radius={18}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flex: 1 }}>
                  <Text variant="bodyStrong" color={isToday ? 'primaryText' : 'text'}>Day {index + 1}</Text>
                  <Text variant="caption" color="textMuted">{formatDate(item, { weekday: 'short', day: 'numeric', month: 'short' })}</Text>
                </View>
                <Text variant="bodyStrong" style={{ width: 80, textAlign: 'right' }}>{formatTime(t.fajr)}</Text>
                <Text variant="bodyStrong" style={{ width: 80, textAlign: 'right', color: colors.goldStrong }}>{formatTime(t.maghrib)}</Text>
              </View>
            </Card>
          );
        }}
      />
    </Screen>
  );
}
