
import { useCallback, useState } from 'react';
import { GoogleSignin, isErrorWithCode, statusCodes } from '@react-native-google-signin/google-signin';
import { useAuth } from '@/context/AuthContext';
import { ApiError } from '@/services/api';

const WEB_ID = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
const IOS_ID = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;

// The ID token is issued for the WEB client id. Android is matched by package name and SHA-1
// in Google Cloud Console, so its client id is not passed here.
GoogleSignin.configure({ webClientId: WEB_ID, iosClientId: IOS_ID });

/**
 * Opens the native Google account picker and exchanges the ID token for an app session.
 * The ID token is verified on our API. The app never trusts it on its own.
 */
export function useGoogleSignIn() {
  const { signInWithGoogle } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = useCallback(async () => {
    setError(null);
    if (!WEB_ID) {
      setError('Google sign-in is not configured. Add the web client id to your .env file.');
      return;
    }
    setBusy(true);
    try {
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      const response = await GoogleSignin.signIn();
      if (response.type !== 'success') return; // cancelled by the user
      const { idToken } = response.data;
      if (!idToken) {
        setError('Google did not return an ID token.');
        return;
      }
      await signInWithGoogle(idToken);
    } catch (err) {
      console.warn('Google sign-in failed:', err);
      if (err instanceof ApiError) setError(err.message);
      else if (isErrorWithCode(err) && err.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE)
        setError('Google Play services is not available on this device.');
      else setError('Could not sign in. Please try again.');
    } finally {
      setBusy(false);
    }
  }, [signInWithGoogle]);

  return { signIn, ready: true, busy, error };
}