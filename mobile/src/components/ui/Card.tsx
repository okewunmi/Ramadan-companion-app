import type { ReactNode } from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { cardShadow, radii } from '@/theme';

export type CardTone = 'surface' | 'tint' | 'deep' | 'peach' | 'mint' | 'primary';

interface CardProps {
  children: ReactNode;
  tone?: CardTone;
  padding?: number;
  radius?: number;
  onPress?: () => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

export function Card({
  children,
  tone = 'surface',
  padding = 16,
  radius = radii.lg,
  onPress,
  accessibilityLabel,
  style,
}: CardProps) {
  const { colors, isDark } = useTheme();
  const background = {
    surface: colors.surface,
    tint: colors.tint,
    deep: colors.deep,
    peach: colors.peach,
    mint: colors.mint,
    primary: colors.primary,
  }[tone];

  const base: StyleProp<ViewStyle> = [
    { backgroundColor: background, padding, borderRadius: radius },
    tone === 'surface' ? cardShadow(isDark) : null,
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        onPress={onPress}
        style={({ pressed }) => [base, pressed ? { opacity: 0.85 } : null]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={base}>{children}</View>;
}
