import { apiFetch } from './api';
import type {
  AuthResponse,
  DeedEntry,
  DeedKey,
  Donation,
  DonationCause,
  FastEntry,
  FastStatus,
  KhatmPlan,
  User,
} from '@/types/api';
import type { AppSettings } from '@/types/settings';

/** One small object per API area keeps call sites readable and easy to mock in tests. */

export const authApi = {
  google: (idToken: string) =>
    apiFetch<AuthResponse>('/auth/google', { method: 'POST', body: { idToken }, auth: false }),
  logout: (refreshToken: string) =>
    apiFetch<void>('/auth/logout', { method: 'POST', body: { refreshToken }, auth: false }),
};

export const meApi = {
  get: () => apiFetch<{ user: User }>('/me'),
  remove: () => apiFetch<void>('/me', { method: 'DELETE' }),
};

export const settingsApi = {
  get: () => apiFetch<{ settings: Partial<AppSettings> }>('/settings'),
  put: (patch: Partial<AppSettings>) =>
    apiFetch<{ settings: Partial<AppSettings> }>('/settings', { method: 'PUT', body: patch }),
};

export const deedsApi = {
  range: (from: string, to: string) =>
    apiFetch<{ deeds: DeedEntry[] }>(`/deeds?from=${from}&to=${to}`),
  put: (day: string, done: DeedKey[]) =>
    apiFetch<{ deed: DeedEntry }>(`/deeds/${day}`, { method: 'PUT', body: { done } }),
};

export const fastsApi = {
  range: (from: string, to: string) =>
    apiFetch<{ fasts: FastEntry[] }>(`/fasts?from=${from}&to=${to}`),
  put: (day: string, status: FastStatus | null) =>
    apiFetch<{ fast: FastEntry | null }>(`/fasts/${day}`, { method: 'PUT', body: { status } }),
};

export const khatmApi = {
  get: () => apiFetch<{ plan: KhatmPlan | null }>('/khatm'),
  put: (plan: KhatmPlan) => apiFetch<{ plan: KhatmPlan }>('/khatm', { method: 'PUT', body: plan }),
};

export const donationsApi = {
  list: (limit = 50) => apiFetch<{ donations: Donation[] }>(`/donations?limit=${limit}`),
  create: (input: { amountMinor: number; currency: string; cause: DonationCause; givenOn: string }) =>
    apiFetch<{ donation: Donation }>('/donations', { method: 'POST', body: input }),
  remove: (id: string) => apiFetch<void>(`/donations/${id}`, { method: 'DELETE' }),
};
