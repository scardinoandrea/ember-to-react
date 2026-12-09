import { tracked } from '@glimmer/tracking';

export class CounterState {
  @tracked count = 0;
  @tracked step = 1;

  increment = (): void => {
    this.count += this.step;
  };

  decrement = (): void => {
    this.count -= this.step;
  };

  setStep = (step: number): void => {
    this.step = step;
  };

  reset = (): void => {
    this.count = 0;
    this.step = 1;
  };
}
