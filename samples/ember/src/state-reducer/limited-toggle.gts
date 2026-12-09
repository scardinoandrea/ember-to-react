import Component from '@glimmer/component';
import Toggle, { type ToggleState } from './toggle.gts';

export default class LimitedToggle extends Component {
  underLimit = (state: ToggleState): boolean => state.count < 3;

  <template>
    <Toggle @canToggle={{this.underLimit}} />
  </template>
}
