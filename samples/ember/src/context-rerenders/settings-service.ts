import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';

// #region show
type Mode = 'light' | 'dark';

export default class SettingsService extends Service {
  @tracked mode: Mode = 'light';
  @tracked size = 16;
}
// #endregion
