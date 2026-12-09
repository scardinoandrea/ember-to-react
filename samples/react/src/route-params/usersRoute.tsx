import { createRoute, createRootRoute } from '@tanstack/react-router';

const rootRoute = createRootRoute();

// #region show
export const usersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'users',
  validateSearch: (search: Record<string, unknown>) => ({ page: Number(search.page) || 1 }),
  component: UsersPage,
});

function UsersPage() {
  const { page } = usersRoute.useSearch();
  const navigate = usersRoute.useNavigate();

  return (
    <>
      <p>Page {page}</p>
      <button type="button" onClick={() => void navigate({ search: { page: page + 1 } })}>
        Next
      </button>
    </>
  );
}
// #endregion
