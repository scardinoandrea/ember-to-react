import { Suspense } from 'react';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';

interface User {
  name: string;
}

const userQuery = (id: string) =>
  queryOptions({
    queryKey: ['users', id],
    queryFn: async ({ signal }): Promise<User> => {
      const response = await fetch(`/api/users/${id}`, { signal });
      return (await response.json()) as User;
    },
  });

function UserName({ id }: { id: string }) {
  const { data: user } = useSuspenseQuery(userQuery(id)); // suspends until loaded
  return <h1>{user.name}</h1>;
}

export function UserPage({ id }: { id: string }) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <UserName id={id} />
    </Suspense>
  );
}
