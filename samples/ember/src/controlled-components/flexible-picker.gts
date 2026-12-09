import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

interface Signature {
  Args: { value?: number; defaultValue?: number; onChange?: (value: number) => void };
}

export default class FlexiblePicker extends Component<Signature> {
  @tracked internal = this.args.defaultValue ?? 0;

  get value(): number {
    return this.args.value ?? this.internal;
  }

  increment = (): void => {
    const next = this.value + 1;
    if (this.args.value === undefined) this.internal = next;
    this.args.onChange?.(next);
  };

  <template>
    <output>{{this.value}}</output>
    <button type="button" {{on "click" this.increment}}>+</button>
  </template>
}
