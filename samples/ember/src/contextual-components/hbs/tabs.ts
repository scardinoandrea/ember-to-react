import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

interface Signature {
  Args: { initial: string };
}

export default class Tabs extends Component<Signature> {
  @tracked active = this.args.initial;

  select = (id: string): void => {
    this.active = id;
  };
}
