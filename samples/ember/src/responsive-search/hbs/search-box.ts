import Component from '@glimmer/component';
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
}
