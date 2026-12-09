import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type { ComponentLike } from '@glint/template';

export default class PreloadChart extends Component {
  @tracked Chart: ComponentLike | undefined;
  @tracked loading = false;

  preload = (): void => {
    void import('../chart.gts');
  };

  show = async (): Promise<void> => {
    this.loading = true;
    this.Chart = (await import('../chart.gts')).default;
    this.loading = false;
  };
}
