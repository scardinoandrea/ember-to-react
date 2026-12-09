import Component from '@glimmer/component';
import type Owner from '@ember/owner';
import { on } from '@ember/modifier';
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

  <template>
    {{#if this.loadTask.isRunning}}
      <p>Loading...</p>
    {{else if this.loadTask.last.isError}}
      <p role="alert">Could not load users.</p>
      <button type="button" {{on "click" this.retry}}>Retry</button>
    {{else}}
      <ul>{{#each this.loadTask.last.value as |name|}}<li>{{name}}</li>{{/each}}</ul>
    {{/if}}
  </template>
}
// #endregion
