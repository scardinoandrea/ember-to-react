import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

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

  <template>
    <p>{{this.count}} doubled is {{this.doubled}}</p>
    <button type="button" {{on "click" this.increment}}>Add one</button>
    <input aria-label="Note" value={{this.note}} {{on "input" this.updateNote}} />
    <p>Note: {{this.note}}</p>
  </template>
}
