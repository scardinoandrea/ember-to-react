import { queryOptions, useQuery } from '@tanstack/react-query';
import type { User } from './useUsers.ts';

// #region show
async function fetchUser(id: string, signal: AbortSignal): Promise<User> {
  const response = await fetch(`/api/users/${encodeURIComponent(id)}`, { signal });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return (await response.json()) as User;
}

export const userQuery = (id: string) =>
  queryOptions({
    queryKey: ['users', id],
    queryFn: ({ signal }) => fetchUser(id, signal),
  });

export function useUser(id: string) {
  return useQuery(userQuery(id));
}
// #endregion
