import type Store from '@ember-data/store';
import type User from '../queries/user.ts';

// #region show
export function forgetUser(store: Store, user: User): void {
  store.unloadRecord(user);
}
// #endregion
