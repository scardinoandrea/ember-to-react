import Component from '@glimmer/component';
import { Countdown } from '../countdown.ts';

export default class CountdownButton extends Component {
  countdown = new Countdown(this, 10);
}
