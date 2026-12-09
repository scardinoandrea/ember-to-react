import Component from '@glimmer/component';

interface Signature {
  Args: { count: number };
}

export default class Badge extends Component<Signature> {
  get visible(): boolean {
    return this.args.count > 0;
  }

  <template>
    {{#if this.visible}}
      <span class="badge">{{@count}}</span>
    {{/if}}
  </template>
}
