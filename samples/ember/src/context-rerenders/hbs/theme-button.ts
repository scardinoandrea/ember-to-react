import Component from '@glimmer/component';
import { service } from '@ember/service';
import type ThemeService from '../theme-service.ts';

export default class ThemeButton extends Component {
  @service declare theme: ThemeService;
}
