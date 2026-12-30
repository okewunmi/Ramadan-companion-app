import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface ListRowProps {
  title: string;
  subtitle?: string;
  icon?: IconName;
  /** Element on the right, e.g. a Switch or a value. */
  right?: ReactNode;
  onPress?: () => void;
  /** Show a chevron when the row is tappable and has no custom right element. */
  chevron?: boolean;
  borderTop?: boolean;
}

export function ListRow({ title, subtitle, icon, right, onPress, chevron, borderTop }: ListRowProps) {
  const { colors } = useTheme();
  const content = (
    <View
      style={{
        minHeight: 56,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderTopWidth: borderTop ? 1 : 0,
        borderTopColor: colors.border,
      }}
    >
      {icon ? (
        <View style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.tint, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={20} color={colors.primaryText} />
        </View>
      ) : null}
      <View style={{ flex: 1 }}>
        <Text variant="bodyStrong">{title}</Text>
        {subtitle ? (
          <Text variant="caption" color="textMuted">
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right}
      {!right && chevron && onPress ? <Icon name="next" size={20} color={colors.textMuted} /> : null}
    </View>
  );

  if (!onPress) return content;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={title} onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
      {content}
    </Pressable>
  );
}
