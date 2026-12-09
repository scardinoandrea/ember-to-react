import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type { ComponentLike } from '@glint/template';

export default class ChartLoader extends Component {
  @tracked Chart: ComponentLike | undefined;
  @tracked loading = false;

  show = async (): Promise<void> => {
    this.loading = true;
    this.Chart = (await import('../chart.gts')).default;
    this.loading = false;
  };
}
