import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

interface Signature {
  Args: { names: string[] };
}

// #region show
export default class FilterList extends Component<Signature> {
  @tracked query = '';

  get matches(): string[] {
    const query = this.query.toLowerCase();
    return this.args.names.filter((name) => name.toLowerCase().includes(query));
  }

  updateQuery = (event: Event): void => {
    this.query = (event.target as HTMLInputElement).value;
  };

  <template>
    <input aria-label="Filter names" value={{this.query}} {{on "input" this.updateQuery}} />
    <ul>
      {{#each this.matches as |name|}}<li>{{name}}</li>{{/each}}
    </ul>
  </template>
}
// #endregion
