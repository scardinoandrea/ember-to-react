import Component from '@glimmer/component';
import { CounterState } from '../counter-state.ts';

export default class Counter extends Component {
  state = new CounterState();
}
