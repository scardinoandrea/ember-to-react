import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type Owner from '@ember/owner';
import { task, timeout } from 'ember-concurrency';

interface Signature {
  Args: { fetchStatus: () => Promise<string> };
}

export default class JobStatus extends Component<Signature> {
  @tracked status = 'queued';

  pollTask = task(async () => {
    while (this.status !== 'done') {
      this.status = await this.args.fetchStatus();
      if (this.status !== 'done') await timeout(5000);
    }
  });

  constructor(owner: Owner, args: Signature['Args']) {
    super(owner, args);
    void this.pollTask.perform();
  }

  <template><p>Job: {{this.status}}</p></template>
}
