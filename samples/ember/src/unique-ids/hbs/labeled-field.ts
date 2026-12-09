import Component from '@glimmer/component';

interface Signature {
  Args: { label: string; hint: string };
}

export default class LabeledField extends Component<Signature> {}
