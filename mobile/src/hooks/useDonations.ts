import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { donationsApi } from '@/services/endpoints';

export function useDonations() {
  const qc = useQueryClient();
  const query = useQuery({ queryKey: ['donations'], queryFn: async () => (await donationsApi.list(100)).donations });
  const invalidate = () => qc.invalidateQueries({ queryKey: ['donations'] });

  const add = useMutation({ mutationFn: donationsApi.create, onSuccess: invalidate });
  const remove = useMutation({ mutationFn: donationsApi.remove, onSuccess: invalidate });

  return {
    donations: query.data ?? [],
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    add: add.mutate,
    adding: add.isPending,
    remove: remove.mutate,
  };
}
