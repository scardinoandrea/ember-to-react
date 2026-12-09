import type { TOC } from '@ember/component/template-only';

interface Build {
  id: number;
  name: string;
  failed: boolean;
}

const BuildList: TOC<{ Args: { builds: Build[] } }> = <template>
  <ul>
    {{#each @builds key="id" as |build|}}
      <li>
        {{build.name}}
        {{#if build.failed}}<strong> failed</strong>{{/if}}
      </li>
    {{/each}}
  </ul>
</template>;

export default BuildList;
