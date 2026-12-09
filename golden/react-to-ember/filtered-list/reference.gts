import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

interface Signature {
  Args: { names: string[] };
}

export default class FilteredList extends Component<Signature> {
  @tracked filter = '';

  get visible(): string[] {
    const filter = this.filter.toLowerCase();
    return this.args.names.filter((name) => name.toLowerCase().includes(filter));
  }

  updateFilter = (event: Event): void => {
    this.filter = (event.target as HTMLInputElement).value;
  };

  <template>
    <input aria-label="Filter names" value={{this.filter}} {{on "input" this.updateFilter}} />
    <ul>
      {{#each this.visible as |name|}}<li>{{name}}</li>{{/each}}
    </ul>
  </template>
}
