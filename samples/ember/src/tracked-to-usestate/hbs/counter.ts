import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class Counter extends Component {
  @tracked count = 0;

  get isEven(): boolean {
    return this.count % 2 === 0;
  }

  increment = (): void => {
    this.count++;
  };
}
