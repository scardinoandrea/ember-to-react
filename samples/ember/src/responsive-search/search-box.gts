import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { restartableTask } from 'ember-concurrency';

interface Signature {
  Args: { search: (term: string, signal: AbortSignal) => Promise<string[]> };
}

export default class SearchBox extends Component<Signature> {
  searchTask = restartableTask(async (term: string) => {
    const controller = new AbortController();
    try {
      return await this.args.search(term, controller.signal);
    } finally {
      controller.abort();
    }
  });

  onInput = (event: Event): void => {
    void this.searchTask.perform((event.target as HTMLInputElement).value);
  };

  <template>
    <input type="search" aria-label="Search users" {{on "input" this.onInput}} />
    {{#if this.searchTask.isRunning}}<p>Searching...</p>{{/if}}
    <ul>
      {{#each this.searchTask.lastSuccessful.value as |name|}}<li>{{name}}</li>{{/each}}
    </ul>
  </template>
}
