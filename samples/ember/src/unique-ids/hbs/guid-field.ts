import Component from '@glimmer/component';
import { guidFor } from '@ember/object/internals';

interface Signature {
  Args: { label: string; hint: string };
}

export default class GuidField extends Component<Signature> {
  id = guidFor(this);
  hintId = `${this.id}-hint`;
}
