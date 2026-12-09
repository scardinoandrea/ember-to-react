import Component from '@glimmer/component';

interface Signature {
  Args: { message: string; tone: 'info' | 'warning'; compact: boolean };
}

export default class Alert extends Component<Signature> {}
