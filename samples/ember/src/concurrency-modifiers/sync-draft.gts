import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import { keepLatestTask } from 'ember-concurrency';

interface Signature {
  Args: { sync: (draft: string) => Promise<void> };
}

export default class SyncDraft extends Component<Signature> {
  @tracked draft = '';

  syncTask = keepLatestTask(async (draft: string) => {
    await this.args.sync(draft);
  });

  onInput = (event: Event): void => {
    this.draft = (event.target as HTMLInputElement).value;
  };
  onSync = (): void => {
    void this.syncTask.perform(this.draft);
  };

  <template>
    <input aria-label="Draft" value={{this.draft}} {{on "input" this.onInput}} />
    <button type="button" {{on "click" this.onSync}}>Sync</button>
  </template>
}
