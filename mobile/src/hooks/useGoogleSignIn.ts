import { useCallback, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { useAuth } from '@/context/AuthContext';
import { ApiError } from '@/services/api';

// Lets the auth popup close itself on web and complete the redirect on native.
WebBrowser.maybeCompleteAuthSession();

const WEB_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
const IOS_ID = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
const ANDROID_ID = process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID;

const configured = Platform.select({ ios: !!IOS_ID, android: !!ANDROID_ID, default: !!WEB_ID });

/**
 * Starts Google sign-in and exchanges the resulting ID token for an app session.
 * The ID token is verified on our API. The app never trusts it on its own.
 */
export function useGoogleSignIn() {
  const { signInWithGoogle } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // The hook throws if a client id is missing, so pass a placeholder and report a clear error on tap.
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    webClientId: WEB_ID || 'not-configured',
    iosClientId: IOS_ID || 'not-configured',
    androidClientId: ANDROID_ID || 'not-configured',
    selectAccount: true,
  });

  useEffect(() => {
    if (!response) return;

    if (response.type === 'success') {
      const idToken = response.params?.id_token;
      if (!idToken) {
        setError('Google did not return an ID token.');
        setBusy(false);
        return;
      }
      signInWithGoogle(idToken)
        .catch((err: unknown) => {
          setError(err instanceof ApiError ? err.message : 'Could not sign in. Please try again.');
        })
        .finally(() => setBusy(false));
    } else if (response.type === 'error') {
      setError(response.error?.message ?? 'Google sign-in failed.');
      setBusy(false);
    } else {
      // dismissed or cancelled by the user
      setBusy(false);
    }
  }, [response, signInWithGoogle]);

  const signIn = useCallback(async () => {
    setError(null);
    if (!configured) {
      setError('Google sign-in is not configured. Add the client ids to your .env file.');
      return;
    }
    setBusy(true);
    const result = await promptAsync();
    if (result.type !== 'success') setBusy(false);
  }, [promptAsync]);

  return { signIn, ready: !!request, busy, error };
}
