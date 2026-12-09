import type Store from '@ember-data/store';
import { query } from '@ember-data/json-api/request';
import type User from './user.ts';

// Request manager style (Ember Data 5.3 default in these docs).
export async function loadUsers(store: Store, search: string): Promise<User[]> {
  const { content } = await store.request(query<User>('user', { 'filter[search]': search }));
  return content.data;
}

// Classic style, kept for teams that have not moved to requests yet.
export async function loadUsersClassic(store: Store, search: string): Promise<User[]> {
  const users = await store.query<User>('user', { filter: { search } });
  return users.slice();
}
