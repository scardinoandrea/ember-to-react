import Component from '@glimmer/component';
import type { SearchBoxApi } from './search-box.ts';

export default class Toolbar extends Component {
  search: SearchBoxApi | undefined;

  setSearch = (api: SearchBoxApi): void => {
    this.search = api;
  };

  clearAndFocus = (): void => {
    this.search?.clear();
    this.search?.focus();
  };
}
