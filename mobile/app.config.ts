import type { ExpoConfig } from 'expo/config';

const ANDROID_PACKAGE = 'com.fourfive.ramadancompanion';
const IOS_BUNDLE_ID = 'com.fourfive.ramadancompanion';
// Google's iOS URL scheme is the iOS client id reversed.
const iosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? '';
const reversedIosClientId = iosClientId.endsWith('.apps.googleusercontent.com')
  ? `com.googleusercontent.apps.${iosClientId.replace('.apps.googleusercontent.com', '')}`
  : null;

const config: ExpoConfig = {
  name: 'Ramadan Companion',
  slug: 'ramadan-companion',
  owner: 'fourfive',
  version: '0.1.0',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  scheme: 'ramadancompanion',
  extra: {
    eas: {
      projectId: 'b23a91af-816a-49f4-85e4-563a0337b556',
    },
  },
  ios: {
    bundleIdentifier: IOS_BUNDLE_ID,
    supportsTablet: false,
  },
  android: {
    package: ANDROID_PACKAGE,
  },
  plugins: [
    'expo-router',
    // Only iOS needs a plugin setting; Android works without it.
    ...(reversedIosClientId
      ? [['@react-native-google-signin/google-signin', { iosUrlScheme: reversedIosClientId }] as [string, object]]
      : []),
    'expo-secure-store',
    'expo-font',
    [
      'expo-location',
      {
        locationWhenInUsePermission:
          'Ramadan Companion uses your location to calculate accurate prayer times and the Qibla direction.',
      },
    ],
    ['expo-notifications', { color: '#5B3FE0' }],
  ],
};

export default config;