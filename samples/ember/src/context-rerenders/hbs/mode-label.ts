import Component from '@glimmer/component';
import { service } from '@ember/service';
import type SettingsService from '../settings-service.ts';

export default class ModeLabel extends Component {
  @service declare settings: SettingsService;
}
