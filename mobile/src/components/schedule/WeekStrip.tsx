import { Pressable, View } from 'react-native';
import { Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { isSameDay } from '@/utils/date';

interface WeekStripProps {
  days: Date[];
  selected: Date;
  onSelect: (date: Date) => void;
}

/** Seven day pills, Monday first. */
export function WeekStrip({ days, selected, onSelect }: WeekStripProps) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {days.map((d) => {
        const active = isSameDay(d, selected);
        const name = d.toLocaleDateString([], { weekday: 'short' });
        return (
          <Pressable
            key={d.toISOString()}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            accessibilityLabel={d.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })}
            onPress={() => onSelect(d)}
            style={{
              flex: 1,
              height: 64,
              borderRadius: 18,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: active ? colors.primary : colors.surface,
            }}
          >
            <Text variant="label" style={{ color: active ? colors.onPrimary : colors.textMuted }}>
              {name}
            </Text>
            <Text variant="heading" style={{ color: active ? colors.onPrimary : colors.text }}>
              {d.getDate()}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
