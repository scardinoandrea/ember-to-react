import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { concat, fn } from '@ember/helper';
import { on } from '@ember/modifier';

const PRICES: Record<string, number> = { small: 3, large: 5 };

function formatPrice(value: number): string {
  return `USD ${value.toFixed(2)}`;
}

export default class SizePicker extends Component {
  @tracked chosen = 'small';

  get price(): number {
    return PRICES[this.chosen] ?? 0;
  }

  choose = (size: string): void => {
    this.chosen = size;
  };

  <template>
    <p id={{concat "price-" this.chosen}}>{{formatPrice this.price}}</p>
    <button type="button" {{on "click" (fn this.choose "small")}}>Small</button>
    <button type="button" {{on "click" (fn this.choose "large")}}>Large</button>
  </template>
}
