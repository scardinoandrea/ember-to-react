import type { TOC } from '@ember/component/template-only';
import type { User } from './user-route.ts';

const UserPage: TOC<{ Args: { model: User } }> = <template>
  <h1>{{@model.name}}</h1>
</template>;

export default UserPage;
