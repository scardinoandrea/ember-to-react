import type Store from '@ember-data/store';
import type User from '../queries/user.ts';

// #region show
export async function deleteUser(_store: Store, user: User): Promise<void> {
  await user.destroyRecord();
}
// #endregion
