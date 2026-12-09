import type Store from '@ember-data/store';
import { deleteRecord } from '@ember-data/json-api/request';
import type User from '../queries/user.ts';

// #region show
export async function deleteUser(store: Store, user: User): Promise<void> {
  await store.request(deleteRecord(user));
}
// #endregion
