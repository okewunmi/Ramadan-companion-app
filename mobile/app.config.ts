import type { ExpoConfig } from 'expo/config';

const ANDROID_PACKAGE = 'com.example.ramadancompanion'; // change before publishing
const IOS_BUNDLE_ID = 'com.example.ramadancompanion'; // change before publishing

/**
 * Google's native OAuth redirect uses the REVERSED iOS client id as a URL scheme,
 * and the application id on Android. Both schemes must be registered in the app.
 */
const iosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? '';
const reversedIosClientId = iosClientId.endsWith('.apps.googleusercontent.com')
  ? `com.googleusercontent.apps.${iosClientId.replace('.apps.googleusercontent.com', '')}`
  : null;

const config: ExpoConfig = {
  name: 'Ramadan Companion',
  slug: 'ramadan-companion',
  version: '0.1.0',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  scheme: ['ramadancompanion', ANDROID_PACKAGE, ...(reversedIosClientId ? [reversedIosClientId] : [])],
  ios: {
    bundleIdentifier: IOS_BUNDLE_ID,
    supportsTablet: false,
  },
  android: {
    package: ANDROID_PACKAGE,
  },
  plugins: [
    'expo-router',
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
