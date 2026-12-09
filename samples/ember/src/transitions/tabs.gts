import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type Owner from '@ember/owner';
import { fn } from '@ember/helper';
import { on } from '@ember/modifier';
import { restartableTask } from 'ember-concurrency';

interface Signature {
  Args: { loadTab: (tab: string) => Promise<string[]> };
}

export default class Tabs extends Component<Signature> {
  tabs = ['posts', 'comments'];
  @tracked items: string[] = [];

  selectTask = restartableTask(async (tab: string) => {
    this.items = await this.args.loadTab(tab); // the old items stay until this line
  });

  constructor(owner: Owner, args: Signature['Args']) {
    super(owner, args);
    void this.selectTask.perform('posts');
  }

  <template>
    {{#each this.tabs as |tab|}}
      <button type="button" {{on "click" (fn this.selectTask.perform tab)}}>{{tab}}</button>
    {{/each}}
    <ul aria-busy={{this.selectTask.isRunning}}>
      {{#each this.items as |item|}}<li>{{item}}</li>{{/each}}
    </ul>
  </template>
}
