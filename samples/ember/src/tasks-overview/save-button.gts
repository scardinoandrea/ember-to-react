import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { dropTask } from 'ember-concurrency';

interface Signature {
  Args: { save: () => Promise<void> };
}

export default class SaveButton extends Component<Signature> {
  saveTask = dropTask(async () => {
    await this.args.save();
  });

  <template>
    <button type="button" disabled={{this.saveTask.isRunning}} {{on "click" this.saveTask.perform}}>
      {{if this.saveTask.isRunning "Saving..." "Save"}}
    </button>
  </template>
}
