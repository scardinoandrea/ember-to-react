import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import { guidFor } from '@ember/object/internals';
import type Owner from '@ember/owner';

export interface SearchBoxApi {
  focus: () => void;
  clear: () => void;
}

interface Signature {
  Args: { onReady: (api: SearchBoxApi) => void };
}

export default class SearchBox extends Component<Signature> {
  @tracked value = '';
  inputId = guidFor(this);

  constructor(owner: Owner, args: Signature['Args']) {
    super(owner, args);
    // #region show
    args.onReady({
      focus: () => document.getElementById(this.inputId)?.focus(),
      clear: () => {
        this.value = '';
      },
    });
    // #endregion
  }

  update = (event: Event): void => {
    this.value = (event.target as HTMLInputElement).value;
  };

  <template>
    <input id={{this.inputId}} aria-label="Search" value={{this.value}} {{on "input" this.update}} />
  </template>
}
