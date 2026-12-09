import { createRoute, redirect } from '@tanstack/react-router';
import { rootRoute } from './root';

// #region show
export const accountRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'account',
  beforeLoad: ({ context }) => {
    if (!context.session.isSignedIn) throw redirect({ to: '/login' });
  },
});
// #endregion
