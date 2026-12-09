import type { TOC } from '@ember/component/template-only';

interface User {
  id: number;
  name: string;
}

// #region show
const Row: TOC<{ Args: { user: User } }> = <template><li>{{@user.name}}</li></template>;

const Roster: TOC<{ Args: { users: User[] } }> = <template>
  <ul>
    {{#each @users key="id" as |user|}}
      <Row @user={{user}} />
    {{/each}}
  </ul>
</template>;

export default Roster;
// #endregion
