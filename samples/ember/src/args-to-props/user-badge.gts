import Component from '@glimmer/component';

interface Signature {
  Args: { name: string; role?: string };
}

export default class UserBadge extends Component<Signature> {
  get role(): string {
    return this.args.role ?? 'member';
  }

  get initials(): string {
    return this.args.name.slice(0, 2).toUpperCase();
  }

  <template>
    <p>{{this.initials}} {{@name}} ({{this.role}})</p>
  </template>
}
