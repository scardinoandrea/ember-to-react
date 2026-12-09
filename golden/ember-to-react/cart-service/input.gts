import Component from '@glimmer/component';
import Service, { service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

export class CartService extends Service {
  @tracked items: string[] = [];

  add = (item: string): void => {
    this.items = [...this.items, item];
  };
}

interface Signature {
  Args: { product: string };
}

export default class AddToCart extends Component<Signature> {
  @service('cart') declare cart: CartService;

  add = (): void => this.cart.add(this.args.product);

  <template>
    <button type="button" {{on "click" this.add}}>Add {{@product}}</button>
    <span>{{this.cart.items.length}} in cart</span>
  </template>
}
