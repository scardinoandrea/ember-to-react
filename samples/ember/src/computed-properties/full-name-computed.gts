import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { computed } from '@ember/object';
import { on } from '@ember/modifier';

export default class FullName extends Component {
  @tracked first = 'Ada';
  @tracked last = 'Lovelace';

  @computed('first', 'last')
  get fullName(): string {
    return `${this.first} ${this.last}`;
  }

  swap = (): void => {
    [this.first, this.last] = [this.last, this.first];
  };

  <template>
    <p>{{this.fullName}}</p>
    <button type="button" {{on "click" this.swap}}>Swap</button>
  </template>
}
