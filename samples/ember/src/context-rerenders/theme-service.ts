import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';

// #region show
type Mode = 'light' | 'dark';

export default class ThemeService extends Service {
  @tracked mode: Mode = 'light';

  toggle = (): void => {
    this.mode = this.mode === 'light' ? 'dark' : 'light';
  };
}
// #endregion
