import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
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
}
