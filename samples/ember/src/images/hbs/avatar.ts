import Component from '@glimmer/component';

interface Signature {
  Args: { src: string; alt: string; width: number; height: number };
}

export default class Avatar extends Component<Signature> {}
