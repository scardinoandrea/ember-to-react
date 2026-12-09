import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { fn } from '@ember/helper';
import { on } from '@ember/modifier';

type Tab = 'posts' | 'comments';

// #region show
export default class Tabs extends Component {
  @tracked tab: Tab = 'posts';

  select = (next: Tab): void => {
    this.tab = next;
  };

  <template>
    <button type="button" {{on "click" (fn this.select "posts")}}>Posts</button>
    <button type="button" {{on "click" (fn this.select "comments")}}>Comments</button>
    <p>Showing {{this.tab}}</p>
  </template>
}
// #endregion
