import { clearTokens, getTokens, saveTokens } from './tokenStore';
import type { AuthResponse } from '@/types/api';

const BASE_URL = (process.env.EXPO_PUBLIC_API_URL ?? '').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
  get isNetwork() {
    return this.status === 0;
  }
}

let onSessionExpired: (() => void) | null = null;

/** AuthContext registers a callback so the API client can sign the user out when refresh fails. */
export function setSessionExpiredHandler(handler: (() => void) | null) {
  onSessionExpired = handler;
}

type RefreshResult = 'ok' | 'expired' | 'offline';
let refreshInFlight: Promise<RefreshResult> | null = null;

/** Single-flight: if five requests get a 401 at once, only one refresh call is made. */
function refreshTokens(): Promise<RefreshResult> {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async (): Promise<RefreshResult> => {
    const tokens = getTokens();
    if (!tokens) return 'expired';
    try {
      const res = await fetch(`${BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: tokens.refreshToken }),
      });
      if (res.status === 401) {
        await clearTokens();
        return 'expired';
      }
      if (!res.ok) return 'offline';
      const data = (await res.json()) as Pick<AuthResponse, 'accessToken' | 'refreshToken'>;
      await saveTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
      return 'ok';
    } catch {
      return 'offline';
    }
  })().finally(() => {
    refreshInFlight = null;
  });

  return refreshInFlight;
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  /** Set false for public endpoints such as sign-in. */
  auth?: boolean;
  signal?: AbortSignal;
}

export async function apiFetch<T>(path: string, options: RequestOptions = {}, retried = false): Promise<T> {
  const { method = 'GET', body, auth = true, signal } = options;

  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const tokens = getTokens();
  if (auth && tokens) headers.Authorization = `Bearer ${tokens.accessToken}`;

  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch {
    throw new ApiError(0, 'network', 'Network request failed');
  }

  if (res.status === 401 && auth && !retried) {
    const result = await refreshTokens();
    if (result === 'ok') return apiFetch<T>(path, options, true);
    if (result === 'expired') onSessionExpired?.();
    if (result === 'offline') throw new ApiError(0, 'network', 'Network request failed');
  }

  if (!res.ok) {
    let code = 'error';
    let message = `Request failed (${res.status})`;
    try {
      const json = (await res.json()) as { error?: { code?: string; message?: string } };
      code = json.error?.code ?? code;
      message = json.error?.message ?? message;
    } catch {
      // body was not JSON
    }
    throw new ApiError(res.status, code, message);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}
