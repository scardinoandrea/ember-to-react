import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { restartableTask, timeout } from 'ember-concurrency';

export default class BookSearch extends Component {
  search = restartableTask(async (term: string) => {
    if (term.length < 2) return [];
    await timeout(300);
    const res = await fetch(`/api/books?q=${encodeURIComponent(term)}`);
    return (await res.json()) as string[];
  });

  onInput = (event: Event): void => {
    void this.search.perform((event.target as HTMLInputElement).value);
  };

  <template>
    <input aria-label="Search books" {{on "input" this.onInput}} />
    {{#if this.search.isRunning}}<p>Searching...</p>{{/if}}
    <ul>
      {{#each this.search.lastSuccessful.value as |title|}}<li>{{title}}</li>{{/each}}
    </ul>
  </template>
}
