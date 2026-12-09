import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { fn } from '@ember/helper';
import { on } from '@ember/modifier';
import type { TOC } from '@ember/component/template-only';

interface User {
  id: number;
  name: string;
}

interface RowSignature {
  Args: { id: number; name: string; onRemove: (id: number) => void };
}

// #region show
const Row: TOC<RowSignature> = <template>
  <li>{{@name}} <button type="button" {{on "click" (fn @onRemove @id)}}>Remove</button></li>
</template>;

export default class Team extends Component<{ Args: { initial: User[] } }> {
  @tracked users: User[] = [...this.args.initial];

  remove = (id: number): void => {
    this.users = this.users.filter((user) => user.id !== id);
  };

  <template>
    <ul>
      {{#each this.users key="id" as |user|}}
        <Row @id={{user.id}} @name={{user.name}} @onRemove={{this.remove}} />
      {{/each}}
    </ul>
  </template>
}
// #endregion
