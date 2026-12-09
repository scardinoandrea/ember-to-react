import Component from '@glimmer/component';

interface Signature {
  Element: HTMLElement;
  Args: { name: string; email: string; unread: number };
}

export default class UserCard extends Component<Signature> {
  get hasUnread(): boolean {
    return this.args.unread > 0;
  }
}
