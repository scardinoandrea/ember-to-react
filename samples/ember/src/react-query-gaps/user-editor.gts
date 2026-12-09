import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import type User from '../queries/user.ts';

interface Signature {
  Args: { user: User };
}

// #region show
export default class UserEditor extends Component<Signature> {
  updateName = (event: Event): void => {
    this.args.user.name = (event.target as HTMLInputElement).value;
  };

  discard = (): void => {
    this.args.user.rollbackAttributes();
  };

  <template>
    <input aria-label="Name" value={{@user.name}} {{on "input" this.updateName}} />
    {{#if @user.hasDirtyAttributes}}
      <button type="button" {{on "click" this.discard}}>Discard</button>
    {{/if}}
  </template>
}
// #endregion
