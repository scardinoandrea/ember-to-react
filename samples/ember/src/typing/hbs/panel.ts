import Component from '@glimmer/component';

interface Signature {
  Args: { title: string; collapsed?: boolean };
  Blocks: { default: [] };
  Element: HTMLElement;
}

export default class Panel extends Component<Signature> {}
