import { createRoute, createRootRoute } from '@tanstack/react-router';

const rootRoute = createRootRoute();

// #region show
export const userRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'users/$userId',
  component: UserPage,
});

function UserPage() {
  const { userId } = userRoute.useParams();
  return <h1>User {userId}</h1>;
}
// #endregion
