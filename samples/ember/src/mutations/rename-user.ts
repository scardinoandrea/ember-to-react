import type Store from '@ember-data/store';
import { updateRecord } from '@ember-data/json-api/request';
import type User from '../queries/user.ts';

// #region show
export async function renameUser(store: Store, user: User, name: string): Promise<void> {
  user.name = name; // every list showing this record updates right away
  await store.request(updateRecord(user));
}
// #endregion
