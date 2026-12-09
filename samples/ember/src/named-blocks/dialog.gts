import Component from '@glimmer/component';

interface Signature {
  Blocks: { header: []; body: []; footer?: [] };
}

export default class Dialog extends Component<Signature> {
  <template>
    <section role="dialog" aria-label="Dialog">
      <header>{{yield to="header"}}</header>
      <div>{{yield to="body"}}</div>
      {{#if (has-block "footer")}}
        <footer>{{yield to="footer"}}</footer>
      {{/if}}
    </section>
  </template>
}
