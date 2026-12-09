import { useQuery } from '@tanstack/react-query';

export function UserName({ id }: { id: string }) {
  const { data, isPending } = useQuery({
    queryKey: ['users', id],
    queryFn: async ({ signal }) => {
      // Reading the signal is what lets TanStack Query cancel the request.
      const response = await fetch(`/api/users/${id}`, { signal });
      return ((await response.json()) as { name: string }).name;
    },
  });

  return <>{isPending ? 'Loading...' : data}</>;
}
