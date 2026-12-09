import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import { restartableTask, timeout } from 'ember-concurrency';

interface Signature {
  Args: { save: (text: string) => Promise<void> };
}

export default class Autosave extends Component<Signature> {
  @tracked text = '';

  saveTask = restartableTask(async (text: string) => {
    await timeout(800);
    await this.args.save(text);
  });

  onInput = (event: Event): void => {
    this.text = (event.target as HTMLTextAreaElement).value;
    void this.saveTask.perform(this.text);
  };

  <template>
    <textarea aria-label="Notes" value={{this.text}} {{on "input" this.onInput}}></textarea>
  </template>
}
