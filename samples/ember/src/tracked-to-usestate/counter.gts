import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

export default class Counter extends Component {
  @tracked count = 0;

  get isEven(): boolean {
    return this.count % 2 === 0;
  }

  increment = (): void => {
    this.count++;
  };

  <template>
    <p>Count: {{this.count}} ({{if this.isEven "even" "odd"}})</p>
    <button type="button" {{on "click" this.increment}}>Add one</button>
  </template>
}
