import Component from '@glimmer/component';
import { task, timeout } from 'ember-concurrency';

export default class JobStatus extends Component {
  constructor(owner, args) {
    super(owner, args);
    this.poll.perform();
  }

  poll = task({ restartable: true }, function* () {
    while (true) {
      const res = yield fetch(`/api/jobs/${this.args.jobId}`);
      const job = yield res.json();
      if (job.state === 'done') return job;
      yield timeout(2000);
    }
  });

  <template>
    {{#if this.poll.isRunning}}Working...{{else}}Done{{/if}}
  </template>
}
