import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { fn } from '@ember/helper';
import { on } from '@ember/modifier';

export default class ItemList extends Component {
  @tracked items = ['milk', 'bread', 'eggs'];

  remove = (name: string): void => {
    this.items = this.items.filter((item) => item !== name);
  };

  <template>
    <ul>
      {{#each this.items as |item|}}
        <li>{{item}} <button type="button" {{on "click" (fn this.remove item)}}>Remove</button></li>
      {{/each}}
    </ul>
  </template>
}
