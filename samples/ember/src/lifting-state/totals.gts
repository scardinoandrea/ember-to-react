import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type { TOC } from '@ember/component/template-only';
import { on } from '@ember/modifier';

// #region show
interface StepperSignature {
  Args: { label: string; value: number; onIncrement: () => void };
}

const Stepper: TOC<StepperSignature> = <template>
  <button type="button" {{on "click" @onIncrement}}>{{@label}}: {{@value}}</button>
</template>;

export default class Totals extends Component {
  @tracked adults = 0;
  @tracked kids = 0;

  get total(): number {
    return this.adults + this.kids;
  }

  addAdult = (): void => {
    this.adults++;
  };

  addKid = (): void => {
    this.kids++;
  };

  <template>
    <Stepper @label="Adults" @value={{this.adults}} @onIncrement={{this.addAdult}} />
    <Stepper @label="Kids" @value={{this.kids}} @onIncrement={{this.addKid}} />
    <p>Guests: {{this.total}}</p>
  </template>
}
// #endregion
