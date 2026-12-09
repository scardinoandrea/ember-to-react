import Component from '@glimmer/component';

interface Signature {
  Args: { label: string; running: boolean };
}

export default class SubmitButton extends Component<Signature> {}
