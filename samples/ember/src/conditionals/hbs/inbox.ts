import Component from '@glimmer/component';

interface Signature {
  Args: { messages: string[]; loading: boolean; unreadOnly: boolean };
}

export default class Inbox extends Component<Signature> {
  get hasMessages(): boolean {
    return this.args.messages.length > 0;
  }
}
