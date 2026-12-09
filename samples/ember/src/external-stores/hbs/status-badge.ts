import Component from '@glimmer/component';
import { service } from '@ember/service';
import type NetworkService from '../network.ts';

export default class StatusBadge extends Component {
  @service declare network: NetworkService;
}
