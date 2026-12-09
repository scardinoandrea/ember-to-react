import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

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

  <template>
    <input aria-label="Draft" value={{this.draft}} {{on "input" this.update}} />
    <button type="button" {{on "click" this.reset}}>Reset</button>
  </template>
}
