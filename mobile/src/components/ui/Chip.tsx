import { Pressable } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Text } from './Text';

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export function Chip({ label, selected = false, onPress }: ChipProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      hitSlop={{ top: 4, bottom: 4 }}
      style={{
        minHeight: 36,
        paddingHorizontal: 16,
        borderRadius: 18,
        justifyContent: 'center',
        backgroundColor: selected ? colors.primary : colors.surface,
      }}
    >
      <Text variant="bodyStrong" style={{ color: selected ? colors.onPrimary : colors.text }}>
        {label}
      </Text>
    </Pressable>
  );
}
