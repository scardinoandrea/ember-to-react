import type { TOC } from '@ember/component/template-only';

interface Signature {
  Args: { title: string };
  Blocks: { default: []; footer: [] };
}

const Card: TOC<Signature> = <template>
  <section class="card">
    <h2>{{@title}}</h2>
    {{yield}}
    {{#if (has-block "footer")}}
      <footer>{{yield to="footer"}}</footer>
    {{/if}}
  </section>
</template>;

export default Card;
