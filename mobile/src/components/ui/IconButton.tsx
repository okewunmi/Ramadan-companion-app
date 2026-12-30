import { Pressable, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { cardShadow } from '@/theme';
import { Icon, type IconName } from './Icon';

type Tone = 'surface' | 'tint' | 'glass' | 'primary' | 'gold';

interface IconButtonProps {
  icon: IconName;
  /** Required: icon-only buttons have no visible text for screen readers. */
  label: string;
  onPress: () => void;
  tone?: Tone;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export function IconButton({ icon, label, onPress, tone = 'surface', size = 44, style }: IconButtonProps) {
  const { colors, isDark } = useTheme();
  const palette = {
    surface: { bg: colors.surface, fg: colors.primaryText },
    tint: { bg: colors.tint, fg: colors.primaryText },
    glass: { bg: 'rgba(255,255,255,0.2)', fg: '#FFFFFF' },
    primary: { bg: colors.primary, fg: colors.onPrimary },
    gold: { bg: colors.gold, fg: '#2E2285' },
  }[tone];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [
        {
          width: size,
          height: size,
          borderRadius: size < 48 ? 16 : size / 2,
          backgroundColor: palette.bg,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.8 : 1,
        },
        tone === 'surface' ? cardShadow(isDark) : null,
        style,
      ]}
    >
      <Icon name={icon} size={size * 0.5} color={palette.fg} />
    </Pressable>
  );
}
