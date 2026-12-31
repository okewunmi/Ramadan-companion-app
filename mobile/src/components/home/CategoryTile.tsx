import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Icon, Text } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { cardShadow } from '@/theme';
import type { Feature } from '@/data/features';

interface CategoryTileProps {
  feature: Feature;
  /** Fixed width for horizontal rows. Omit inside a grid. */
  width?: number;
  height?: number;
}

/** A tappable feature tile: coloured icon square over a short label. */
export function CategoryTile({ feature, width, height = 92 }: CategoryTileProps) {
  const { colors, isDark } = useTheme();
  const bg = { tint: colors.tint, peach: colors.peach, mint: colors.mint }[feature.tone];
  const fg = { tint: colors.primaryText, peach: colors.peachText, mint: colors.mintText }[feature.tone];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={feature.title}
      onPress={() => router.push(feature.href)}
      style={({ pressed }) => [
        {
          width ,
          height,
          borderRadius: 12,
          backgroundColor: colors.surface,
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          opacity: pressed ? 0.85 : 1,
        },
        cardShadow(isDark),
      ]}
    >
      <View style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={feature.icon} size={22} color={fg} />
      </View>
      <Text variant="label" align="center" numberOfLines={2}>
        {feature.title}
      </Text>
    </Pressable>
  );
}
