import Component from '@glimmer/component';
import { on } from '@ember/modifier';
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

  <template>
    <button type="button" {{on "click" this.open}}>Open</button>
  </template>
}
// #endregion
