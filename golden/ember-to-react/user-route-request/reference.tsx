import { queryOptions, useSuspenseQuery, type QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, createRoute } from '@tanstack/react-router';

type User = { id: string; name: string };

const rootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()();

const userQuery = (id: string) =>
  queryOptions({
    queryKey: ['user', id],
    queryFn: async ({ signal }): Promise<User> => {
      const res = await fetch(`/api/users/${id}`, { signal });
      return (await res.json()) as User;
    },
  });

export const userRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'users/$userId',
  loader: ({ context, params }) => context.queryClient.ensureQueryData(userQuery(params.userId)),
  component: UserPage,
});

function UserPage() {
  const { userId } = userRoute.useParams();
  const { data: user } = useSuspenseQuery(userQuery(userId));
  return <h1>{user.name}</h1>;
}
