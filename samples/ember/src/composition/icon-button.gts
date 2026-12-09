import Component from '@glimmer/component';
import type { ComponentLike } from '@glint/template';

interface Signature {
  Args: { label: string; icon: ComponentLike };
}

export default class IconButton extends Component<Signature> {
  <template>
    <button type="button"><@icon /> {{@label}}</button>
  </template>
}
