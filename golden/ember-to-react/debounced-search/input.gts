import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { restartableTask, timeout } from 'ember-concurrency';

interface Signature {
  Args: { search: (term: string) => Promise<string[]> };
}

export default class CitySearch extends Component<Signature> {
  searchTask = restartableTask(async (term: string) => {
    await timeout(300);
    return this.args.search(term);
  });

  onInput = (event: Event): void => {
    void this.searchTask.perform((event.target as HTMLInputElement).value);
  };

  <template>
    <input type="search" aria-label="Search cities" {{on "input" this.onInput}} />
    {{#if this.searchTask.isRunning}}<p>Searching...</p>{{/if}}
    <ul>
      {{#each this.searchTask.last.value as |city|}}<li>{{city}}</li>{{/each}}
    </ul>
  </template>
}
