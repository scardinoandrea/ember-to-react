import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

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

  <template>
    <form {{on "submit" this.add}}>
      <input aria-label="New todo" value={{this.draft}} {{on "input" this.updateDraft}} />
      <button type="submit">Add</button>
    </form>
    <p>{{this.remaining}} to do</p>
    <ul>
      {{#each this.items as |item|}}<li>{{item}}</li>{{/each}}
    </ul>
  </template>
}
