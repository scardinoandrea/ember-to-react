import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

const PRICES: Record<string, number> = { small: 3, large: 5 };

// {{format-price}} lives in app/helpers/format-price.ts and is found by name.
export default class SizePicker extends Component {
  @tracked chosen = 'small';

  get price(): number {
    return PRICES[this.chosen] ?? 0;
  }

  choose = (size: string): void => {
    this.chosen = size;
  };
}
