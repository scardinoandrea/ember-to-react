import { useQuery } from '@tanstack/react-query';

type User = { id: string; name: string };

export function ProfileName({ userId }: { userId: string }) {
  const { data } = useQuery({
    queryKey: ['user', userId],
    queryFn: async ({ signal }): Promise<User> => {
      const res = await fetch(`/api/users/${userId}`, { signal });
      return (await res.json()) as User;
    },
  });
  return <p>{data ? data.name : 'Loading...'}</p>;
}
