import Component from '@glimmer/component';
import { service } from '@ember/service';
import type SettingsService from './settings-service.ts';

// #region show
// Updates when the mode changes, but not when the size does.
export default class ModeLabel extends Component {
  @service declare settings: SettingsService;

  <template><p>Mode: {{this.settings.mode}}</p></template>
}
// #endregion
