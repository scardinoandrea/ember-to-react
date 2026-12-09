import Component from '@glimmer/component';

interface User {
  id: number;
  name: string;
}

export default class Row extends Component<{ Args: { user: User } }> {}
