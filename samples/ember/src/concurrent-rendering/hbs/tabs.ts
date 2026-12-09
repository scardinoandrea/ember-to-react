import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

type Tab = 'posts' | 'comments';

export default class Tabs extends Component {
  @tracked tab: Tab = 'posts';

  select = (next: Tab): void => {
    this.tab = next;
  };
}
