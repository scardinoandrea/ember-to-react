import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class TodoList extends Component {
  @tracked items: string[] = [];
  @tracked draft = '';

  get remaining(): number {
    return this.items.length;
  }

  updateDraft = (event: Event): void => {
    this.draft = (event.target as HTMLInputElement).value;
  };

  add = (event: SubmitEvent): void => {
    event.preventDefault();
    this.items = [...this.items, this.draft];
    this.draft = '';
  };
}
