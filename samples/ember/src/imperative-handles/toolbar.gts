import Component from '@glimmer/component';
import { on } from '@ember/modifier';
import SearchBox, { type SearchBoxApi } from './search-box.gts';

export default class Toolbar extends Component {
  search: SearchBoxApi | undefined;

  setSearch = (api: SearchBoxApi): void => {
    this.search = api;
  };

  clearAndFocus = (): void => {
    this.search?.clear();
    this.search?.focus();
  };

  <template>
    <SearchBox @onReady={{this.setSearch}} />
    <button type="button" {{on "click" this.clearAndFocus}}>Clear and focus</button>
  </template>
}
