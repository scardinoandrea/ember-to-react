import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class ItemList extends Component {
  @tracked items = ['milk', 'bread', 'eggs'];

  remove = (name: string): void => {
    this.items = this.items.filter((item) => item !== name);
  };
}
