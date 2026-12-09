import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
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
    args.onReady({
      focus: () => document.getElementById(this.inputId)?.focus(),
      clear: () => {
        this.value = '';
      },
    });
  }

  update = (event: Event): void => {
    this.value = (event.target as HTMLInputElement).value;
  };
}
