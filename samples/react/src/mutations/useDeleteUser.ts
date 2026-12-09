import { useMutation, useQueryClient } from '@tanstack/react-query';

async function removeUser(id: string): Promise<void> {
  const response = await fetch(`/api/users/${encodeURIComponent(id)}`, { method: 'DELETE' });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
}

// #region show
export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => removeUser(id),
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: ['users', id], exact: true });
      return queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}
// #endregion
