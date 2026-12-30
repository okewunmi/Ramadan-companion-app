import { View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';

interface ProgressBarProps {
  /** 0 to 1 */
  value: number;
  /** Use on dark cards (deep, primary) where the track must be translucent white. */
  onDark?: boolean;
  height?: number;
}

export function ProgressBar({ value, onDark = false, height = 8 }: ProgressBarProps) {
  const { colors } = useTheme();
  const clamped = Math.max(0, Math.min(1, value));
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={{
        height,
        borderRadius: height / 2,
        backgroundColor: onDark ? 'rgba(255,255,255,0.22)' : colors.tintStrong,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          width: `${clamped * 100}%`,
          height,
          borderRadius: height / 2,
          backgroundColor: onDark ? colors.gold : colors.primary,
        }}
      />
    </View>
  );
}
