import Component from '@glimmer/component';
import { tracked, cached } from '@glimmer/tracking';
import { on } from '@ember/modifier';

interface Signature {
  Args: { users: string[]; term: string };
}

// #region show
export default class UserList extends Component<Signature> {
  @tracked expanded = false;

  @cached
  get visible(): string[] {
    const { users, term } = this.args;
    return users.filter((user) => user.includes(term)).sort((a, b) => a.localeCompare(b));
  }

  get shown(): string[] {
    return this.expanded ? this.visible : this.visible.slice(0, 5);
  }

  toggle = (): void => {
    this.expanded = !this.expanded;
  };

  <template>
    <ul>
      {{#each this.shown as |user|}}<li>{{user}}</li>{{/each}}
    </ul>
    <button type="button" {{on "click" this.toggle}}>
      {{if this.expanded "Show fewer" "Show all"}}
    </button>
  </template>
}
// #endregion
