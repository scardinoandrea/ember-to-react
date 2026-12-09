import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { service } from '@ember/service';
import type ThemeService from './theme-service.ts';

// #region show
export default class ThemeButton extends Component {
  @service declare theme: ThemeService;

  <template>
    <button type="button" {{on "click" this.theme.toggle}}>Mode: {{this.theme.mode}}</button>
  </template>
}
// #endregion
