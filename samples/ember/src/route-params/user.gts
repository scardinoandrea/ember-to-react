import type { TOC } from '@ember/component/template-only';

// #region show
const UserTemplate: TOC<{ Args: { model: { id: string } } }> = <template>
  <h1>User {{@model.id}}</h1>
</template>;

export default UserTemplate;
// #endregion
