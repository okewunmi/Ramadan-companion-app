import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { FastingCheck } from '@/components/schedule/FastingCheck';
import { WeekStrip } from '@/components/schedule/WeekStrip';
import { Card, Screen, ScreenHeader, SectionTitle, Text } from '@/components/ui';
import { usePrayer } from '@/context/PrayerContext';
import { useTheme } from '@/context/ThemeContext';
import { useFasts } from '@/hooks/useFasts';
import { formatDate, formatTime, toDayKey, weekOf } from '@/utils/date';
import { formatHijri, toHijri } from '@/utils/hijri';
import { useSettings } from '@/context/SettingsContext';

export default function ScheduleScreen() {
  const { colors } = useTheme();
  const { timesFor } = usePrayer();
  const { settings } = useSettings();
  const [selected, setSelected] = useState(() => new Date());

  const week = useMemo(() => weekOf(selected), [selected]);
  const dayKey = toDayKey(selected);
  const { byDay, setStatus } = useFasts(toDayKey(week[0]!), toDayKey(week[6]!));

  const times = timesFor(selected);
  const timeline = [
    { label: 'Sehri ends (Fajr)', time: times.fajr },
    { label: 'Sunrise', time: times.sunrise },
    { label: 'Dhuhr', time: times.dhuhr },
    { label: 'Asr', time: times.asr },
    { label: 'Iftar (Maghrib)', time: times.maghrib },
    { label: 'Isha', time: times.isha },
  ];

  return (
    <Screen scroll>
      <ScreenHeader title="Schedule" hideBack />
      <WeekStrip days={week} selected={selected} onSelect={setSelected} />

      <View style={{ marginTop: 16 }}>
        <Text variant="heading">{formatDate(selected)}</Text>
        <Text variant="caption" color="primaryText">
          {formatHijri(toHijri(selected, settings.hijriOffset))}
        </Text>
      </View>

      <FastingCheck status={byDay.get(dayKey)} onChange={(s) => setStatus(dayKey, s)} />

      <SectionTitle title="Timeline" />
      <Card padding={16}>
        {timeline.map((row, i) => {
          const key = row.label;
          const highlight = key.startsWith('Sehri') || key.startsWith('Iftar');
          return (
            <View key={key} style={{ flexDirection: 'row', alignItems: 'stretch', minHeight: 52 }}>
              <View style={{ alignItems: 'center', width: 20 }}>
                <View style={{ width: 12, height: 12, marginTop: 4, borderRadius: 6, backgroundColor: highlight ? colors.goldStrong : colors.primary }} />
                {i < timeline.length - 1 ? <View style={{ flex: 1, width: 2, backgroundColor: colors.border }} /> : null}
              </View>
              <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', paddingLeft: 12 }}>
                <Text variant={highlight ? 'bodyStrong' : 'body'}>{row.label}</Text>
                <Text variant="bodyStrong" color="primaryText">
                  {formatTime(row.time)}
                </Text>
              </View>
            </View>
          );
        })}
      </Card>
    </Screen>
  );
}
