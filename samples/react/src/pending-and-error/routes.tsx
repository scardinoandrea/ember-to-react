import { QueryClient } from '@tanstack/react-query';
import { createRootRoute, createRoute, useRouter } from '@tanstack/react-router';
import { userQuery } from '../queries/useUser';

const queryClient = new QueryClient();

// #region show
export const rootRoute = createRootRoute({
  notFoundComponent: () => <p>Page not found.</p>,
});

export const userRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'users/$userId',
  loader: ({ params }) => queryClient.ensureQueryData(userQuery(params.userId)),
  pendingComponent: () => <p>Loading...</p>,
  errorComponent: UserError,
});

function UserError() {
  const router = useRouter();
  return (
    <>
      <p role="alert">Could not load the user.</p>
      <button type="button" onClick={() => void router.invalidate()}>
        Retry
      </button>
    </>
  );
}
// #endregion
