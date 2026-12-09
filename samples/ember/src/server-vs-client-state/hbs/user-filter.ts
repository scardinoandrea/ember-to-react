import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type User from '../../queries/user.ts';

interface Signature {
  Args: { users: User[] };
}

// #region show
export default class UserFilter extends Component<Signature> {
  @tracked filter = ''; // client state

  get visible(): User[] {
    // `@users` is server state: the route's model hook put it there
    return this.args.users.filter((user) => user.name.includes(this.filter));
  }

  updateFilter = (event: Event): void => {
    this.filter = (event.target as HTMLInputElement).value;
  };
}
// #endregion
