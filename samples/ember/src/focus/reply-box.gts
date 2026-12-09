import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import { guidFor } from '@ember/object/internals';
import { schedule } from '@ember/runloop';

export default class ReplyBox extends Component {
  @tracked open = false;
  inputId = guidFor(this);

  show = (): void => {
    this.open = true;
    schedule('afterRender', () => document.getElementById(this.inputId)?.focus());
  };

  <template>
    {{#if this.open}}
      <input id={{this.inputId}} aria-label="Reply" />
    {{else}}
      <button type="button" {{on "click" this.show}}>Reply</button>
    {{/if}}
  </template>
}
