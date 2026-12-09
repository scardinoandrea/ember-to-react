import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class Checklist extends Component<{ Args: { initial: string[] } }> {
  @tracked items: string[] = [...this.args.initial];

  reverse = (): void => {
    this.items = [...this.items].reverse();
  };
}
