import Component from '@glimmer/component';
import UserBadge from './user-badge.gts';

interface Signature {
  Args: { name: string; role: string };
}

export default class ProfilePage extends Component<Signature> {
  <template>
    <section>
      <UserBadge @name={{@name}} />
      <p>{{@role}}</p>
    </section>
  </template>
}
