import Component from '@glimmer/component';
import { cached, tracked } from '@glimmer/tracking';

const TODOS = ['buy milk', 'write docs', 'walk dog', 'water plants'];

export default class TodoFilter extends Component {
  @tracked query = '';

  @cached
  get matches(): string[] {
    return TODOS.filter((todo) => todo.includes(this.query));
  }

  update = (event: Event): void => {
    this.query = (event.target as HTMLInputElement).value;
  };
}
