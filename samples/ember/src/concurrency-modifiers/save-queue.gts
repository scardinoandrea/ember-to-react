import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import { enqueueTask } from 'ember-concurrency';

interface Signature {
  Args: { save: (note: string) => Promise<void> };
}

export default class SaveQueue extends Component<Signature> {
  @tracked note = '';

  saveTask = enqueueTask(async (note: string) => {
    await this.args.save(note);
  });

  onInput = (event: Event): void => {
    this.note = (event.target as HTMLInputElement).value;
  };
  onSave = (): void => {
    void this.saveTask.perform(this.note);
  };

  <template>
    <input aria-label="Note" value={{this.note}} {{on "input" this.onInput}} />
    <button type="button" {{on "click" this.onSave}}>Save</button>
    {{#if this.saveTask.isRunning}}<p>Saving...</p>{{/if}}
  </template>
}
