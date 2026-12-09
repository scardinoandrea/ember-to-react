import type { TOC } from '@ember/component/template-only';
import { on } from '@ember/modifier';
import type UsersController from './users-controller.ts';

// #region show
const UsersTemplate: TOC<{ Args: { controller: UsersController } }> = <template>
  <button type="button" {{on "click" @controller.toggleSort}}>Sort: {{@controller.sort}}</button>
  <button type="button" {{on "click" @controller.select}}>Select first</button>
  <p>Selected: {{@controller.selected}}</p>
</template>;

export default UsersTemplate;
// #endregion
