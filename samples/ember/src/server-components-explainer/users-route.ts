import Route from '@ember/routing/route';
import { listUsers, type User } from './api.ts';

// #region show
// The route runs in the browser: this code and `listUsers` ship in the app bundle.
export default class UsersRoute extends Route {
  override model(): Promise<User[]> {
    return listUsers();
  }
}
// #endregion
