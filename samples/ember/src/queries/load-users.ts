import type Store from '@ember-data/store';
import { query } from '@ember-data/json-api/request';
import type User from './user.ts';

// #region show
export async function loadUsers(store: Store, search: string): Promise<User[]> {
  const { content } = await store.request(query<User>('user', { 'filter[search]': search }));
  return content.data;
}
// #endregion
