import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

// #region show
export default class SortedNumbers extends Component<{ Args: { numbers: number[] } }> {
  @tracked sorted: number[] = [];

  get label(): string {
    return this.sorted.join(', ');
  }

  sort = (): void => {
    const worker = new Worker(new URL('./sort.worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (event: MessageEvent<number[]>) => {
      this.sorted = event.data;
      worker.terminate();
    };
    worker.postMessage(this.args.numbers);
  };

  <template>
    <button type="button" {{on "click" this.sort}}>Sort in a worker</button>
    <p>{{this.label}}</p>
  </template>
}
// #endregion
