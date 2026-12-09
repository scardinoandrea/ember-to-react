import type Store from '@ember-data/store';
import type User from './user.ts';

// #region show
export async function loadUsers(store: Store, search: string): Promise<User[]> {
  const users = await store.query<User>('user', { filter: { search } });
  return users.slice();
}
// #endregion
