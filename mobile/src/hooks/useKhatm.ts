import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { khatmApi } from '@/services/endpoints';
import type { KhatmPlan } from '@/types/api';

export function useKhatm() {
  const qc = useQueryClient();
  const query = useQuery({ queryKey: ['khatm'], queryFn: async () => (await khatmApi.get()).plan });

  const save = useMutation({
    mutationFn: (plan: KhatmPlan) => khatmApi.put(plan),
    onMutate: async (plan) => {
      await qc.cancelQueries({ queryKey: ['khatm'] });
      const previous = qc.getQueryData<KhatmPlan | null>(['khatm']);
      qc.setQueryData(['khatm'], plan);
      return { previous };
    },
    onError: (_e, _p, ctx) => qc.setQueryData(['khatm'], ctx?.previous ?? null),
    onSettled: () => qc.invalidateQueries({ queryKey: ['khatm'] }),
  });

  return { plan: query.data ?? null, isLoading: query.isLoading, isError: query.isError, refetch: query.refetch, save: save.mutate };
}
