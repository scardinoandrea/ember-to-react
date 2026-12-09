import { queryOptions, useQuery } from '@tanstack/react-query';

export interface User {
  id: string;
  name: string;
  email: string;
}

async function fetchUsers(search: string, signal: AbortSignal): Promise<User[]> {
  const url = `/api/users?filter[search]=${encodeURIComponent(search)}`;
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return (await response.json()) as User[];
}

export const usersQuery = (search: string) =>
  queryOptions({
    queryKey: ['users', { search }],
    queryFn: ({ signal }) => fetchUsers(search, signal),
  });

export function useUsers(search: string) {
  return useQuery(usersQuery(search));
}
