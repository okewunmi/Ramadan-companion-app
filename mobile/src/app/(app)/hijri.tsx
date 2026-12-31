import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Card, IconButton, Screen, ScreenHeader, SectionTitle, Text } from '@/components/ui';
import { useSettings } from '@/context/SettingsContext';
import { useTheme } from '@/context/ThemeContext';
import { OCCASIONS } from '@/data/occasions';
import { addDays, formatDate, isSameDay } from '@/utils/date';
import { firstOfHijriMonth, hijriMonthLength, HIJRI_MONTHS, toHijri } from '@/utils/hijri';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function HijriCalendarScreen() {
  const { colors } = useTheme();
  const { settings } = useSettings();
  const off = settings.hijriOffset;
  const today = new Date();
  const [view, setView] = useState(() => {
    const h = toHijri(today, off);
    return { year: h.year, month: h.month };
  });

  const { first, length } = useMemo(() => {
    const f = firstOfHijriMonth(view.year, view.month, today, off);
    return { first: f, length: hijriMonthLength(view.year, view.month, f, off) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, off]);

  const shift = (delta: number) =>
    setView(({ year, month }) => {
      const m = month + delta;
      if (m < 1) return { year: year - 1, month: 12 };
      if (m > 12) return { year: year + 1, month: 1 };
      return { year, month: m };
    });

  const cells: (number | null)[] = [...Array(first.getDay()).fill(null), ...Array.from({ length }, (_, i) => i + 1)];
  const occasions = OCCASIONS.filter((o) => o.month === view.month);

  return (
    <Screen scroll>
      <ScreenHeader title="Hijri Calendar" />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <IconButton icon="back" label="Previous month" onPress={() => shift(-1)} />
        <Text variant="heading" accessibilityRole="header">{HIJRI_MONTHS[view.month - 1]} {view.year} AH</Text>
        <IconButton icon="next" label="Next month" onPress={() => shift(1)} />
      </View>

      <Card>
        <View style={{ flexDirection: 'row' }}>
          {WEEKDAYS.map((w, i) => (
            <Text key={i} variant="label" color="textMuted" align="center" style={{ width: `${100 / 7}%` }}>{w}</Text>
          ))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
          {cells.map((day, i) => {
            const date = day ? addDays(first, day - 1) : null;
            const isToday = date ? isSameDay(date, today) : false;
            const special = day ? OCCASIONS.some((o) => o.month === view.month && o.day === day) : false;
            return (
              <View key={i} style={{ width: `${100 / 7}%`, aspectRatio: 1, padding: 2 }}>
                {day ? (
                  <View
                    accessible
                    accessibilityLabel={`${day} ${HIJRI_MONTHS[view.month - 1]}, ${formatDate(date!)}${special ? ', occasion' : ''}`}
                    style={{ flex: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: isToday ? colors.primary : special ? colors.peach : 'transparent' }}
                  >
                    <Text variant="bodyStrong" style={{ color: isToday ? colors.onPrimary : special ? colors.peachText : colors.text }}>{day}</Text>
                    <Text variant="caption" style={{ fontSize: 9, color: isToday ? colors.onPrimary : colors.textMuted }}>{date!.getDate()}</Text>
                  </View>
                ) : null}
              </View>
            );
          })}
        </View>
      </Card>

      {occasions.length ? (
        <>
          <SectionTitle title="Occasions this month" />
          {occasions.map((o) => (
            <Card key={o.name} tone="peach" style={{ marginBottom: 8 }}>
              <Text variant="bodyStrong" color="peachText">{o.day} {HIJRI_MONTHS[o.month - 1]}: {o.name}</Text>
            </Card>
          ))}
        </>
      ) : null}
      <Text variant="caption" color="textMuted" style={{ marginTop: 12 }}>
        Dates are calculated and may differ by a day from local moon sighting. Use the adjustment in Settings.
      </Text>
    </Screen>
  );
}
