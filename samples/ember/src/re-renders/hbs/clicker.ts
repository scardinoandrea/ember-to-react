import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class Clicker extends Component<{ Blocks: { default: [] } }> {
  @tracked count = 0;

  increment = (): void => {
    this.count++;
  };
}
