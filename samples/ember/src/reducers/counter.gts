import Component from '@glimmer/component';
import { fn } from '@ember/helper';
import { on } from '@ember/modifier';
import { CounterState } from './counter-state.ts';

export default class Counter extends Component {
  state = new CounterState();

  <template>
    <p>Count: {{this.state.count}} (step {{this.state.step}})</p>
    <button type="button" {{on "click" this.state.decrement}}>-</button>
    <button type="button" {{on "click" this.state.increment}}>+</button>
    <button type="button" {{on "click" (fn this.state.setStep 5)}}>Step 5</button>
    <button type="button" {{on "click" this.state.reset}}>Reset</button>
  </template>
}
