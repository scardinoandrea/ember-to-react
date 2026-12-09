import Component from '@glimmer/component';

interface Signature {
  Args: { name: string };
}

export default class UserBadge extends Component<Signature> {
  <template>
    <strong>{{@name}}</strong>
  </template>
}
