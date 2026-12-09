import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import { Countdown } from './countdown.ts';

export default class CountdownButton extends Component {
  countdown = new Countdown(this, 10);

  <template>
    <p>{{this.countdown.remaining}} s left</p>
    <button type="button" {{on "click" this.countdown.reset}}>Restart</button>
  </template>
}
