import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class Tally extends Component {
  @tracked count = 0;
  @tracked note = '';

  get doubled(): number {
    return this.count * 2;
  }

  increment = (): void => {
    this.count++;
  };

  updateNote = (event: Event): void => {
    this.note = (event.target as HTMLInputElement).value;
  };
}
