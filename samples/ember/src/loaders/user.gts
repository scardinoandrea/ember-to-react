import type { TOC } from '@ember/component/template-only';
import type User from '../queries/user.ts';

// #region show
const UserTemplate: TOC<{ Args: { model: User } }> = <template>
  <h1>{{@model.name}}</h1>
</template>;

export default UserTemplate;
// #endregion
