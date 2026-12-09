import type { TOC } from '@ember/component/template-only';

interface Signature {
  Args: { heading: string };
  Blocks: { default: []; actions: [] };
}

const Panel: TOC<Signature> = <template>
  <div class="panel">
    <header>
      <h3>{{@heading}}</h3>
      {{yield to="actions"}}
    </header>
    <div class="panel-body">{{yield}}</div>
  </div>
</template>;

export default Panel;
