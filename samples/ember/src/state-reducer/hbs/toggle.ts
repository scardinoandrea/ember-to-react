import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export interface ToggleState {
  on: boolean;
  count: number;
}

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
}
