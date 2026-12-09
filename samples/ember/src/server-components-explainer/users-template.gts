import type { TOC } from '@ember/component/template-only';
import type { User } from './api.ts';

// #region show
const UsersTemplate: TOC<{ Args: { model: User[] } }> = <template>
  <ul>
    {{#each @model key="id" as |user|}}<li>{{user.name}}</li>{{/each}}
  </ul>
</template>;

export default UsersTemplate;
// #endregion
