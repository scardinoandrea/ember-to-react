import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

export interface ToggleState {
  on: boolean;
  count: number;
}

// #region show
interface Signature {
  Args: { canToggle?: (state: ToggleState) => boolean };
}

export default class Toggle extends Component<Signature> {
  @tracked on = false;
  @tracked count = 0;

  toggle = (): void => {
    if (this.args.canToggle?.({ on: this.on, count: this.count }) === false) return;
    this.on = !this.on;
    this.count++;
  };

  reset = (): void => {
    this.on = false;
    this.count = 0;
  };

  <template>
    <button type="button" aria-pressed={{if this.on "true" "false"}} {{on "click" this.toggle}}>
      {{if this.on "On" "Off"}} ({{this.count}})
    </button>
    <button type="button" {{on "click" this.reset}}>Reset</button>
  </template>
}
// #endregion
