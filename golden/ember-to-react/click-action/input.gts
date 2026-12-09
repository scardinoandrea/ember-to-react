import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { on } from '@ember/modifier';

interface Signature {
  Args: { onSave: (title: string) => void };
}

export default class TitleEditor extends Component<Signature> {
  @tracked title = '';

  @action updateTitle(event: Event): void {
    this.title = (event.target as HTMLInputElement).value;
  }

  @action save(): void {
    this.args.onSave(this.title);
    this.title = '';
  }

  <template>
    <input aria-label="Title" value={{this.title}} {{on "input" this.updateTitle}} />
    <button type="button" {{on "click" this.save}}>Save</button>
  </template>
}
