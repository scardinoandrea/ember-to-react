import Component from '@glimmer/component';

interface Signature {
  Args: { value: number; onChange: (value: number) => void };
}

export default class QuantityPicker extends Component<Signature> {
  decrement = (): void => {
    this.args.onChange(Math.max(0, this.args.value - 1));
  };

  increment = (): void => {
    this.args.onChange(this.args.value + 1);
  };
}
