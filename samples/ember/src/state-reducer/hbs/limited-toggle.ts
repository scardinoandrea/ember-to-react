import Component from '@glimmer/component';
import type { ToggleState } from '../toggle.gts';

export default class LimitedToggle extends Component {
  underLimit = (state: ToggleState): boolean => state.count < 3;
}
