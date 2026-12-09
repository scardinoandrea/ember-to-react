import Component from '@glimmer/component';

interface Signature {
  Args: { items: string[] };
  Blocks: { default: [item: string] };
}

export default class List extends Component<Signature> {
  <template>
    <ul>
      {{#each @items as |item|}}<li>{{yield item}}</li>{{/each}}
    </ul>
  </template>
}
