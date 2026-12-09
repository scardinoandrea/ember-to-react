import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type Owner from '@ember/owner';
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
}
