import { View } from 'react-native';
import { Switch, Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { formatTime } from '@/utils/date';
import type { PrayerEntry } from '@/utils/prayer';

interface PrayerRowProps {
  entry: PrayerEntry;
  /** Highlight the prayer that is next. */
  isNext: boolean;
  alertOn: boolean;
  onToggleAlert: (value: boolean) => void;
  borderTop?: boolean;
}

/** One prayer with its time and an alert switch. */
export function PrayerRow({ entry, isNext, alertOn, onToggleAlert, borderTop }: PrayerRowProps) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        minHeight: 60,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 16,
        borderTopWidth: borderTop ? 1 : 0,
        borderTopColor: colors.border,
        backgroundColor: isNext ? colors.tint : 'transparent',
      }}
    >
      <Text variant="bodyStrong" color={isNext ? 'primaryText' : 'text'} style={{ flex: 1 }}>
        {entry.label}
        {isNext ? '  •  Next' : ''}
      </Text>
      <Text variant="bodyStrong" color={isNext ? 'primaryText' : 'text'}>
        {formatTime(entry.time)}
      </Text>
      <Switch label={`${entry.label} alert`} value={alertOn} onValueChange={onToggleAlert} />
    </View>
  );
}
