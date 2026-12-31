import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useQueryClient } from '@tanstack/react-query';
import { ApiError, setSessionExpiredHandler } from '@/services/api';
import { authApi, meApi } from '@/services/endpoints';
import { getJSON, removeKey, setJSON, StorageKeys } from '@/services/storage';
import { clearTokens, getTokens, loadTokens, saveTokens } from '@/services/tokenStore';
import type { User } from '@/types/api';

export type AuthStatus = 'loading' | 'signedOut' | 'signedIn';

interface AuthValue {
  status: AuthStatus;
  user: User | null;
  /** Exchanges a Google ID token for an app session. */
  signInWithGoogle: (idToken: string) => Promise<void>;
  signOut: () => Promise<void>;
  /** Permanently deletes the account and all server data, then signs out. */
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [user, setUser] = useState<User | null>(null);

  /** Clears everything tied to the session on this device. */
  const clearLocalSession = useCallback(async () => {
    // Forget the Google account too, so the next sign-in shows the account picker.
    await GoogleSignin.signOut().catch(() => {});
    await clearTokens();
    await removeKey(StorageKeys.authUser);
    queryClient.clear();
    setUser(null);
    setStatus('signedOut');
  }, [queryClient]);

  // If a refresh is rejected anywhere in the app, drop to the sign-in screen.
  useEffect(() => {
    setSessionExpiredHandler(() => {
      void clearLocalSession();
    });
    return () => setSessionExpiredHandler(null);
  }, [clearLocalSession]);

  // Restore the session on launch. Works offline by trusting the cached profile first.
  useEffect(() => {
    let alive = true;

    (async () => {
      const tokens = await loadTokens();
      if (!tokens) {
        if (alive) setStatus('signedOut');
        return;
      }

      const cached = await getJSON<User>(StorageKeys.authUser);
      if (cached && alive) {
        setUser(cached);
        setStatus('signedIn');
      }

      try {
        const { user: fresh } = await meApi.get();
        if (!alive) return;
        setUser(fresh);
        setStatus('signedIn');
        void setJSON(StorageKeys.authUser, fresh);
      } catch (err) {
        if (!alive) return;
        const offline = err instanceof ApiError && err.isNetwork;
        // Offline with a cached profile: stay signed in. Offline without one: show sign-in
        // but keep the tokens so the next launch can try again.
        if (!offline) await clearLocalSession();
        else if (!cached) setStatus('signedOut');
      }
    })();

    return () => {
      alive = false;
    };
  }, [clearLocalSession]);

  const signInWithGoogle = useCallback(async (idToken: string) => {
    const data = await authApi.google(idToken);
    await saveTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
    await setJSON(StorageKeys.authUser, data.user);
    setUser(data.user);
    setStatus('signedIn');
  }, []);

  const signOut = useCallback(async () => {
    const refreshToken = getTokens()?.refreshToken;
    if (refreshToken) {
      try {
        await authApi.logout(refreshToken);
      } catch {
        // The server may be unreachable. We still sign out locally.
      }
    }
    await clearLocalSession();
  }, [clearLocalSession]);

  const deleteAccount = useCallback(async () => {
    await meApi.remove();
    await clearLocalSession();
  }, [clearLocalSession]);

  const value = useMemo<AuthValue>(
    () => ({ status, user, signInWithGoogle, signOut, deleteAccount }),
    [status, user, signInWithGoogle, signOut, deleteAccount],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}