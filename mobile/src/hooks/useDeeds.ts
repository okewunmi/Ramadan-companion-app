import { useCallback, useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deedsApi } from '@/services/endpoints';
import type { DeedEntry, DeedKey } from '@/types/api';

/** Daily deeds for a date range with optimistic toggling. */
export function useDeeds(from: string, to: string) {
  const qc = useQueryClient();
  const queryKey = useMemo(() => ['deeds', from, to] as const, [from, to]);
  const query = useQuery({ queryKey, queryFn: async () => (await deedsApi.range(from, to)).deeds });

  const mutation = useMutation({
    mutationFn: ({ day, done }: { day: string; done: DeedKey[] }) => deedsApi.put(day, done),
    onMutate: async ({ day, done }) => {
      await qc.cancelQueries({ queryKey: ['deeds'] });
      const previous = qc.getQueryData<DeedEntry[]>(queryKey);
      qc.setQueryData<DeedEntry[]>(queryKey, (old = []) => [...old.filter((d) => d.day !== day), { day, done }]);
      return { previous };
    },
    onError: (_e, _v, ctx) => ctx?.previous && qc.setQueryData(queryKey, ctx.previous),
    onSettled: () => qc.invalidateQueries({ queryKey: ['deeds'] }),
  });

  const byDay = useMemo(() => new Map((query.data ?? []).map((d) => [d.day, d.done] as const)), [query.data]);

  const toggle = useCallback(
    (day: string, key: DeedKey) => {
      const current = byDay.get(day) ?? [];
      const done = current.includes(key) ? current.filter((k) => k !== key) : [...current, key];
      mutation.mutate({ day, done });
    },
    [byDay, mutation],
  );

  return { byDay, toggle, isLoading: query.isLoading, isError: query.isError, refetch: query.refetch };
}
