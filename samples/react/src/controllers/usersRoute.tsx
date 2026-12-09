import { useState } from 'react';
import { createRoute, createRootRoute } from '@tanstack/react-router';

const rootRoute = createRootRoute();

// #region show
export const usersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'users',
  validateSearch: (search: Record<string, unknown>) => ({
    sort: search.sort === 'email' ? ('email' as const) : ('name' as const),
  }),
  component: UsersPage,
});

function UsersPage() {
  const { sort } = usersRoute.useSearch(); // lives in the URL
  const navigate = usersRoute.useNavigate();
  const [selected, setSelected] = useState<string | null>(null); // reset on unmount

  return (
    <>
      <button
        type="button"
        onClick={() => void navigate({ search: { sort: sort === 'name' ? 'email' : 'name' } })}
      >
        Sort: {sort}
      </button>
      <button type="button" onClick={() => setSelected('first')}>
        Select first
      </button>
      <p>Selected: {selected}</p>
    </>
  );
}
// #endregion
