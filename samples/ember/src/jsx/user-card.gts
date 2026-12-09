import Component from '@glimmer/component';

interface Signature {
  Element: HTMLElement;
  Args: { name: string; email: string; unread: number };
}

export default class UserCard extends Component<Signature> {
  get hasUnread(): boolean {
    return this.args.unread > 0;
  }

  <template>
    <section ...attributes>
      <h2>{{@name}}</h2>
      <a href="mailto:{{@email}}">{{@email}}</a>
      <p>{{if this.hasUnread @unread "No"}} unread</p>
    </section>
  </template>
}
