import type { ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Icon, Text, type IconName } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';

interface OnboardingStepProps {
  icon: IconName;
  title: string;
  body: string;
  step: number;
  total: number;
  primaryLabel: string;
  onPrimary: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  loading?: boolean;
  children?: ReactNode;
}

/** One page of the onboarding flow: illustration panel, copy, optional controls, actions. */
export function OnboardingStep({
  icon,
  title,
  body,
  step,
  total,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
  loading,
  children,
}: OnboardingStepProps) {
  const { colors } = useTheme();

  return (
    <View style={{ flex: 1 }}>
      <View
        style={{
          height: '38%',
          backgroundColor: colors.primary,
          borderBottomLeftRadius: 48,
          borderBottomRightRadius: 48,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View
          style={{
            width: 140,
            height: 140,
            borderRadius: 70,
            backgroundColor: 'rgba(255,255,255,0.16)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name={icon} size={72} color={colors.gold} />
        </View>
      </View>

      <View style={{ flex: 1, paddingHorizontal: 28, paddingTop: 28 }}>
        <Text variant="display" accessibilityRole="header">
          {title}
        </Text>
        <Text variant="body" color="textMuted" style={{ marginTop: 10 }}>
          {body}
        </Text>
        {children}
      </View>

      <View style={{ paddingHorizontal: 28, paddingBottom: 20, gap: 8 }}>
        <View
          accessibilityLabel={`Step ${step + 1} of ${total}`}
          style={{ flexDirection: 'row', gap: 6, marginBottom: 12 }}
        >
          {Array.from({ length: total }, (_, i) => (
            <View
              key={i}
              style={{
                height: 8,
                width: i === step ? 24 : 8,
                borderRadius: 4,
                backgroundColor: i === step ? colors.primary : colors.tintStrong,
              }}
            />
          ))}
        </View>
        <Button label={primaryLabel} onPress={onPrimary} loading={loading} />
        {secondaryLabel && onSecondary ? <Button label={secondaryLabel} onPress={onSecondary} variant="ghost" /> : null}
      </View>
    </View>
  );
}
