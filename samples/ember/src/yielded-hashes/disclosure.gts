import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { hash } from '@ember/helper';

interface Signature {
  Blocks: { default: [{ isOpen: boolean; toggle: () => void }] };
}

export default class Disclosure extends Component<Signature> {
  @tracked isOpen = false;

  toggle = (): void => {
    this.isOpen = !this.isOpen;
  };

  <template>
    {{yield (hash isOpen=this.isOpen toggle=this.toggle)}}
  </template>
}
