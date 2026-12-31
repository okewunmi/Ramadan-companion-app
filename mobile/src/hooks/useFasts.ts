import { useCallback, useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fastsApi } from '@/services/endpoints';
import type { FastEntry, FastStatus } from '@/types/api';

/**
 * Fasting log for a date range (day keys "YYYY-MM-DD", inclusive).
 * Updates are optimistic: the UI changes instantly and rolls back if the API call fails.
 */
export function useFasts(from: string, to: string) {
  const qc = useQueryClient();
  const queryKey = useMemo(() => ['fasts', from, to] as const, [from, to]);

  const query = useQuery({
    queryKey,
    queryFn: async () => (await fastsApi.range(from, to)).fasts,
  });

  const mutation = useMutation({
    mutationFn: ({ day, status }: { day: string; status: FastStatus | null }) => fastsApi.put(day, status),
    onMutate: async ({ day, status }) => {
      await qc.cancelQueries({ queryKey: ['fasts'] });
      const previous = qc.getQueryData<FastEntry[]>(queryKey);
      qc.setQueryData<FastEntry[]>(queryKey, (old = []) => {
        const rest = old.filter((f) => f.day !== day);
        return status ? [...rest, { day, status }] : rest;
      });
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(queryKey, ctx.previous);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: ['fasts'] }),
  });

  const byDay = useMemo(() => new Map((query.data ?? []).map((f) => [f.day, f.status] as const)), [query.data]);
  const setStatus = useCallback((day: string, status: FastStatus | null) => mutation.mutate({ day, status }), [mutation]);

  return { byDay, setStatus, isLoading: query.isLoading, isError: query.isError, refetch: query.refetch };
}
