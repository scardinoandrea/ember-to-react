import Component from '@glimmer/component';
import type Owner from '@ember/owner';
import { task } from 'ember-concurrency';

interface Signature {
  Args: { id: string };
}

export default class UserName extends Component<Signature> {
  loadTask = task(async () => {
    const controller = new AbortController();
    try {
      const response = await fetch(`/api/users/${this.args.id}`, { signal: controller.signal });
      return ((await response.json()) as { name: string }).name;
    } finally {
      // Runs on success, on error and when the task is cancelled.
      controller.abort();
    }
  });

  constructor(owner: Owner, args: Signature['Args']) {
    super(owner, args);
    void this.loadTask.perform();
  }

  <template>
    {{#if this.loadTask.isRunning}}Loading...{{else}}{{this.loadTask.last.value}}{{/if}}
  </template>
}
