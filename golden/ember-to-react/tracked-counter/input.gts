import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

export default class Counter extends Component {
  @tracked count = 0;

  get label(): string {
    return this.count === 1 ? 'time' : 'times';
  }

  increment = (): void => {
    this.count++;
  };

  <template>
    <button type="button" {{on "click" this.increment}}>
      Clicked {{this.count}} {{this.label}}
    </button>
  </template>
}
