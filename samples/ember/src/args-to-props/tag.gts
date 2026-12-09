import Component from '@glimmer/component';

interface Signature {
  Args: { label: string };
  Element: HTMLSpanElement;
}

export default class Tag extends Component<Signature> {
  <template>
    <span ...attributes>{{@label}}</span>
  </template>
}
