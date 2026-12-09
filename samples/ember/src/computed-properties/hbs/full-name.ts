import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class FullName extends Component {
  @tracked first = 'Ada';
  @tracked last = 'Lovelace';

  get fullName(): string {
    return `${this.first} ${this.last}`;
  }

  swap = (): void => {
    [this.first, this.last] = [this.last, this.first];
  };
}
