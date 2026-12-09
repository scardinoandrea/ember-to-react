import Component from '@glimmer/component';
import { service } from '@ember/service';
import { on } from '@ember/modifier';
import type ThemeService from './theme.ts';

export default class ThemeToggle extends Component {
  @service declare theme: ThemeService;

  <template>
    <button type="button" {{on "click" this.theme.toggle}}>Theme: {{this.theme.mode}}</button>
  </template>
}
