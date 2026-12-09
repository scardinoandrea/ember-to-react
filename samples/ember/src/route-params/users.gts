import type { TOC } from '@ember/component/template-only';
import { on } from '@ember/modifier';
import type UsersController from './users-controller.ts';

// #region show
const UsersTemplate: TOC<{ Args: { controller: UsersController } }> = <template>
  <p>Page {{@controller.page}}</p>
  <button type="button" {{on "click" @controller.next}}>Next</button>
</template>;

export default UsersTemplate;
// #endregion
