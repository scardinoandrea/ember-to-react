import type Store from '@ember-data/store';
import { findRecord } from '@ember-data/json-api/request';
import type User from './user.ts';

// #region show
export async function loadUser(store: Store, id: string): Promise<User> {
  const { content } = await store.request(findRecord<User>('user', id));
  return content.data;
}
// #endregion
