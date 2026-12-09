import Component from '@glimmer/component';
import { service } from '@ember/service';
import type ThemeService from '../theme.ts';

export default class ThemeToggle extends Component {
  @service declare theme: ThemeService;
}
