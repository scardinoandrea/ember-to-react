import Component from '@glimmer/component';

interface Signature {
  Args: { messages: string[]; loading: boolean; unreadOnly: boolean };
}

export default class Inbox extends Component<Signature> {
  get hasMessages(): boolean {
    return this.args.messages.length > 0;
  }

  <template>
    {{#if @loading}}
      <p>Loading...</p>
    {{else if this.hasMessages}}
      <p>{{@messages.length}} messages</p>
    {{else}}
      <p>Nothing here</p>
    {{/if}}
    {{#unless @loading}}
      <button type="button">Refresh</button>
    {{/unless}}
    <span>{{if @unreadOnly "Unread only" "All mail"}}</span>
  </template>
}
