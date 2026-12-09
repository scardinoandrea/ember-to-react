import Component from '@glimmer/component';

interface Signature {
  Args: { title: string; collapsed?: boolean };
  Blocks: { default: [] };
  Element: HTMLElement;
}

export default class Panel extends Component<Signature> {
  <template>
    <section ...attributes>
      <h2>{{@title}}</h2>
      {{#unless @collapsed}}{{yield}}{{/unless}}
    </section>
  </template>
}
