import { tracked } from '@glimmer/tracking';
import { registerDestructor } from '@ember/destroyable';

export class Countdown {
  @tracked remaining: number;
  #seconds: number;

  constructor(owner: object, seconds: number) {
    this.#seconds = seconds;
    this.remaining = seconds;
    const id = setInterval(() => {
      if (this.remaining > 0) this.remaining--;
    }, 1000);
    registerDestructor(owner, () => clearInterval(id));
  }

  reset = (): void => {
    this.remaining = this.#seconds;
  };
}
