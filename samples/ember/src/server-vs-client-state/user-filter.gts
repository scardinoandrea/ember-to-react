import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import type User from '../queries/user.ts';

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

  <template>
    <input aria-label="Filter users" value={{this.filter}} {{on "input" this.updateFilter}} />
    <ul>
      {{#each this.visible as |user|}}<li>{{user.name}}</li>{{/each}}
    </ul>
  </template>
}
// #endregion
