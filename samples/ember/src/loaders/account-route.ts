import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type RouterService from '@ember/routing/router-service';
import type SessionService from './session.ts';

// #region show
export default class AccountRoute extends Route {
  @service declare session: SessionService;
  @service declare router: RouterService;

  override beforeModel(): void {
    if (!this.session.isSignedIn) this.router.transitionTo('login');
  }
}
// #endregion
