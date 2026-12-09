import Component from '@glimmer/component';
import { LinkTo } from '@ember/routing';

interface Signature {
  Args: { userId: string; name: string };
}

// #region show
export default class UserLink extends Component<Signature> {
  <template>
    <LinkTo @route="users.user" @model={{@userId}}>{{@name}}</LinkTo>
  </template>
}
// #endregion
