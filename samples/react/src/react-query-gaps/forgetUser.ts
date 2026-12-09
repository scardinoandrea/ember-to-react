import type { QueryClient } from '@tanstack/react-query';

// #region show
export function forgetUser(queryClient: QueryClient, id: string): void {
  queryClient.removeQueries({ queryKey: ['users', id], exact: true });
}
// #endregion
