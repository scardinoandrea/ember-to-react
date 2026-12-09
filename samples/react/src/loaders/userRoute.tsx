import { useSuspenseQuery } from '@tanstack/react-query';
import { createRoute } from '@tanstack/react-router';
import { userQuery } from '../queries/useUser';
import { rootRoute } from './root';

// #region show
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
// #endregion
