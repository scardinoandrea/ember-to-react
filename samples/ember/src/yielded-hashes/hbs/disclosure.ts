import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class Disclosure extends Component {
  @tracked isOpen = false;

  toggle = (): void => {
    this.isOpen = !this.isOpen;
  };
}
