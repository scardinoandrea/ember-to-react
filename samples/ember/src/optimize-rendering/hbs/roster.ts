import Component from '@glimmer/component';

interface User {
  id: number;
  name: string;
}

export default class Roster extends Component<{ Args: { users: User[] } }> {}
