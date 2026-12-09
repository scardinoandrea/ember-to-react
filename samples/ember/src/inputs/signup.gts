import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

export default class Signup extends Component {
  @tracked email = '';
  @tracked subscribed = false;

  updateEmail = (event: Event): void => {
    this.email = (event.target as HTMLInputElement).value;
  };

  toggleSubscribed = (event: Event): void => {
    this.subscribed = (event.target as HTMLInputElement).checked;
  };

  <template>
    <input type="email" aria-label="Email" value={{this.email}} {{on "input" this.updateEmail}} />
    <label>
      <input type="checkbox" checked={{this.subscribed}} {{on "change" this.toggleSubscribed}} />
      Send me updates
    </label>
    <p>{{this.email}} {{if this.subscribed "will" "will not"}} get updates</p>
  </template>
}
