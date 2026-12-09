import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

// #region show
export default class Checklist extends Component<{ Args: { initial: string[] } }> {
  @tracked items: string[] = [...this.args.initial];

  reverse = (): void => {
    this.items = [...this.items].reverse();
  };

  <template>
    <button type="button" {{on "click" this.reverse}}>Reverse</button>
    <ul>
      {{#each this.items key="@identity" as |item|}}
        <li><label><input type="checkbox" /> {{item}}</label></li>
      {{/each}}
    </ul>
  </template>
}
// #endregion
