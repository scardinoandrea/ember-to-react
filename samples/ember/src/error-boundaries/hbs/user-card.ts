import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type Owner from '@ember/owner';
import { task } from 'ember-concurrency';

interface Signature {
  Args: { loadName: () => Promise<string> };
}

// #region show
export default class UserCard extends Component<Signature> {
  @tracked name = '';
  @tracked error: string | null = null;

  loadTask = task(async () => {
    this.error = null;
    try {
      this.name = await this.args.loadName();
    } catch (e) {
      this.error = (e as Error).message;
    }
  });

  constructor(owner: Owner, args: Signature['Args']) {
    super(owner, args);
    void this.loadTask.perform();
  }
}
// #endregion
