import Component from '@glimmer/component';

interface Signature {
  Args: { onClose: () => void };
  Blocks: { default: [] };
}

export default class Modal extends Component<Signature> {
  get destination(): HTMLElement | null {
    return document.getElementById('modal-root');
  }
}
