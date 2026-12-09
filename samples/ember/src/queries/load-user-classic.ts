import type Store from '@ember-data/store';
import type User from './user.ts';

// #region show
export async function loadUser(store: Store, id: string): Promise<User> {
  return store.findRecord<User>('user', id);
}
// #endregion
