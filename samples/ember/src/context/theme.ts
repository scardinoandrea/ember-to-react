import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';

export default class ThemeService extends Service {
  @tracked mode: 'light' | 'dark' = 'light';

  toggle = (): void => {
    this.mode = this.mode === 'light' ? 'dark' : 'light';
  };
}
