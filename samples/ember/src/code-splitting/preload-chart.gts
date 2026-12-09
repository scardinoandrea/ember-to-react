import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import type { ComponentLike } from '@glint/template';

// #region show
export default class PreloadChart extends Component {
  @tracked Chart: ComponentLike | undefined;
  @tracked loading = false;

  preload = (): void => {
    void import('./chart.gts');
  };

  show = async (): Promise<void> => {
    this.loading = true;
    this.Chart = (await import('./chart.gts')).default;
    this.loading = false;
  };

  <template>
    <button type="button" {{on "mouseenter" this.preload}} {{on "focus" this.preload}} {{on "click" this.show}}>
      Show chart
    </button>
    {{#if this.loading}}<p>Loading chart...</p>{{/if}}
    {{#if this.Chart}}<this.Chart />{{/if}}
  </template>
}
// #endregion
