import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { User } from '../queries/useUsers';

async function patchUser(id: string, name: string): Promise<User> {
  const response = await fetch(`/api/users/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return (await response.json()) as User;
}

// #region show
export function useRenameUser() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, name }: { id: string; name: string }) => patchUser(id, name),
    // nothing updates by itself: mark every users query stale
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  });
}
// #endregion
