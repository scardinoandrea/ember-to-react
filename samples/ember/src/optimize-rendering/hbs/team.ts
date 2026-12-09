import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

interface User {
  id: number;
  name: string;
}

export default class Team extends Component<{ Args: { initial: User[] } }> {
  @tracked users: User[] = [...this.args.initial];

  remove = (id: number): void => {
    this.users = this.users.filter((user) => user.id !== id);
  };
}
