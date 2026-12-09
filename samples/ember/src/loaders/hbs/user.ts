import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type Store from '@ember-data/store';
import { loadUser } from '../../queries/load-user.ts';

// #region show
export default class UserRoute extends Route {
  @service declare store: Store;

  override model(params: { user_id: string }) {
    return loadUser(this.store, params.user_id);
  }
}
// #endregion
