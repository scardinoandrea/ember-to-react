import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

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
}
