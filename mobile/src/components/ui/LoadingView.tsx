import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Text } from './Text';

interface LoadingViewProps {
  message?: string;
}

export function LoadingView({ message }: LoadingViewProps) {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 }}>
      <ActivityIndicator color={colors.primary} size="large" />
      {message ? (
        <Text variant="body" color="textMuted" align="center">
          {message}
        </Text>
      ) : null}
    </View>
  );
}

interface ErrorViewProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorView({ message, onRetry }: ErrorViewProps) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 }}>
      <Text variant="body" color="textMuted" align="center">
        {message}
      </Text>
      {onRetry ? (
        <Text variant="bodyStrong" color="primaryText" onPress={onRetry} accessibilityRole="button">
          Try again
        </Text>
      ) : null}
    </View>
  );
}
