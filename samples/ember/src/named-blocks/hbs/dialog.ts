import Component from '@glimmer/component';

interface Signature {
  Blocks: { header: []; body: []; footer?: [] };
}

export default class Dialog extends Component<Signature> {}
