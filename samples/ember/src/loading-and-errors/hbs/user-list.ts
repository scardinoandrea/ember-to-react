import Component from '@glimmer/component';
import type Owner from '@ember/owner';
import { task } from 'ember-concurrency';

interface Signature {
  Args: { load: () => Promise<string[]> };
}

// #region show
export default class UserList extends Component<Signature> {
  loadTask = task(async () => await this.args.load());

  constructor(owner: Owner, args: Signature['Args']) {
    super(owner, args);
    this.retry();
  }

  retry = (): void => {
    this.loadTask.perform().catch(() => undefined);
  };
}
// #endregion
