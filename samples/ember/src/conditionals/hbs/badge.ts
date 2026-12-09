import Component from '@glimmer/component';

interface Signature {
  Args: { count: number };
}

export default class Badge extends Component<Signature> {
  get visible(): boolean {
    return this.args.count > 0;
  }
}
