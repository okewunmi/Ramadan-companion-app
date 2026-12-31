import { View } from 'react-native';
import { Button, Icon, Screen, Text } from '@/components/ui';
import { useGoogleSignIn } from '@/hooks/useGoogleSignIn';
import { useTheme } from '@/context/ThemeContext';

export default function SignInScreen() {
  const { colors } = useTheme();
  const { signIn, ready, busy, error } = useGoogleSignIn();

  return (
    <Screen edges={['top', 'bottom']} background={colors.deep}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
        <View
          style={{
            width: 112,
            height: 112,
            borderRadius: 40,
            backgroundColor: 'rgba(255,255,255,0.14)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="moon" size={56} color={colors.gold} />
        </View>
        <Text variant="display" color="onDeep" align="center" accessibilityRole="header">
          Ramadan Companion
        </Text>
        <Text variant="body" color="onDeep" align="center" style={{ opacity: 0.9, maxWidth: 300 }}>
          Prayer times, Sehri and Iftar, Quran, duas and your daily deeds, kept in sync on every device.
        </Text>
      </View>

      <View style={{ gap: 12 }}>
        {error ? (
          <Text variant="body" align="center" style={{ color: colors.gold }} accessibilityLiveRegion="polite">
            {error}
          </Text>
        ) : null}
        <Button label="Continue with Google" variant="gold" onPress={signIn} loading={busy} disabled={!ready} />
        <Text variant="caption" color="onDeep" align="center" style={{ opacity: 0.8 }}>
          We only use your name and email to keep your data safe and synced.
        </Text>
      </View>
    </Screen>
  );
}
