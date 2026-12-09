import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class Signup extends Component {
  @tracked email = '';
  @tracked subscribed = false;

  updateEmail = (event: Event): void => {
    this.email = (event.target as HTMLInputElement).value;
  };

  toggleSubscribed = (event: Event): void => {
    this.subscribed = (event.target as HTMLInputElement).checked;
  };
}
