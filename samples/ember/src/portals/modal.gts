import Component from '@glimmer/component';
import { on } from '@ember/modifier';

interface Signature {
  Args: { onClose: () => void };
  Blocks: { default: [] };
}

export default class Modal extends Component<Signature> {
  get destination(): HTMLElement | null {
    return document.getElementById('modal-root');
  }

  <template>
    {{#if this.destination}}
      {{#in-element this.destination insertBefore=null}}
        <div role="dialog" aria-label="Details">
          {{yield}}
          <button type="button" {{on "click" @onClose}}>Close</button>
        </div>
      {{/in-element}}
    {{/if}}
  </template>
}
