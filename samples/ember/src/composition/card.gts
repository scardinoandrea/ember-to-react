import Component from '@glimmer/component';

interface Signature {
  Args: { title: string };
  Blocks: { default: [] };
  Element: HTMLElement;
}

export default class Card extends Component<Signature> {
  <template>
    <article ...attributes>
      <h3>{{@title}}</h3>
      {{yield}}
    </article>
  </template>
}
