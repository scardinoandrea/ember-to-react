import type Store from '@ember-data/store';
import type User from '../queries/user.ts';

// #region show
export async function renameUser(_store: Store, user: User, name: string): Promise<void> {
  user.name = name; // every list showing this record updates right away
  await user.save();
}
// #endregion
