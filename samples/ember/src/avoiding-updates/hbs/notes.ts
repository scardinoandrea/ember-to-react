import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class Notes extends Component {
  @tracked draft = '';
  items = ['alpha', 'beta', 'gamma'];

  update = (event: Event): void => {
    this.draft = (event.target as HTMLInputElement).value;
  };
}
