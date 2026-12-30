import { Pressable, View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  /** Spoken by screen readers, e.g. "Fajr reminder". */
  label: string;
}

/** Themed switch with a 48x28 track so it matches the design. */
export function Switch({ value, onValueChange, label }: SwitchProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={() => onValueChange(!value)}
      hitSlop={8}
      style={{
        width: 48,
        height: 28,
        borderRadius: 14,
        backgroundColor: value ? colors.primary : colors.switchOff,
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          position: 'absolute',
          top: 3,
          left: value ? 23 : 3,
          width: 22,
          height: 22,
          borderRadius: 11,
          backgroundColor: '#FFFFFF',
        }}
      />
    </Pressable>
  );
}
