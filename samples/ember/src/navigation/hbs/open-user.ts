import Component from '@glimmer/component';
import { service } from '@ember/service';
import type RouterService from '@ember/routing/router-service';

interface Signature {
  Args: { userId: string };
}

// #region show
export default class OpenUser extends Component<Signature> {
  @service declare router: RouterService;

  open = (): void => {
    this.router.transitionTo('users.user', this.args.userId);
  };
}
// #endregion
