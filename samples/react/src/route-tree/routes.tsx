import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router';

// #region show
const rootRoute = createRootRoute({ component: Outlet });

const usersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'users',
  component: () => (
    <>
      <h1>Users</h1>
      <Outlet />
    </>
  ),
});

const userRoute = createRoute({
  getParentRoute: () => usersRoute,
  path: '$userId',
});

const routeTree = rootRoute.addChildren([usersRoute.addChildren([userRoute])]);
export const router = createRouter({ routeTree });
// #endregion
