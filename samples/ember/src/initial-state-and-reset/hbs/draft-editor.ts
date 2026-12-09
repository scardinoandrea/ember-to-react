import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

interface Signature {
  Args: { initialText: string };
}

export default class DraftEditor extends Component<Signature> {
  @tracked draft = this.args.initialText;

  update = (event: Event): void => {
    this.draft = (event.target as HTMLInputElement).value;
  };

  reset = (): void => {
    this.draft = this.args.initialText;
  };
}
