import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { fn, hash } from '@ember/helper';
import { on } from '@ember/modifier';
import type { ComponentLike } from '@glint/template';

interface TabSignature {
  Args: { id: string; active: string; onSelect: (id: string) => void };
  Blocks: { default: [] };
}

interface Signature {
  Args: { initial: string };
  Blocks: {
    default: [{ Tab: ComponentLike<{ Args: { Named: { id: string } }; Blocks: { default: [] } }> }];
  };
}

// #region show
class Tab extends Component<TabSignature> {
  get selected(): string {
    return this.args.id === this.args.active ? 'true' : 'false';
  }

  <template>
    <button type="button" role="tab" aria-selected={{this.selected}} {{on "click" (fn @onSelect @id)}}>
      {{yield}}
    </button>
  </template>
}

export default class Tabs extends Component<Signature> {
  @tracked active = this.args.initial;

  select = (id: string): void => {
    this.active = id;
  };

  <template>
    <div role="tablist">
      {{yield (hash Tab=(component Tab active=this.active onSelect=this.select))}}
    </div>
  </template>
}
// #endregion
