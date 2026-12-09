import Component from '@glimmer/component';
import type User from '../../queries/user.ts';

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
}
// #endregion
