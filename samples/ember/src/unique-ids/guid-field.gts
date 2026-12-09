import Component from '@glimmer/component';
import { guidFor } from '@ember/object/internals';

interface Signature {
  Args: { label: string; hint: string };
}

export default class GuidField extends Component<Signature> {
  id = guidFor(this);
  hintId = `${this.id}-hint`;

  <template>
    <label for={{this.id}}>{{@label}}</label>
    <input id={{this.id}} aria-describedby={{this.hintId}} />
    <p id={{this.hintId}}>{{@hint}}</p>
  </template>
}
