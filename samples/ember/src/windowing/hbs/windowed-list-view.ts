import Component from '@glimmer/component';
import { htmlSafe } from '@ember/template';
import { ROW_HEIGHT, WindowView } from './window-view.ts';

export default class WindowedList extends Component<{ Args: { items: string[] } }> {
  view = new WindowView(() => this.args.items.length);

  get visible(): string[] {
    return this.args.items.slice(this.view.first, this.view.last);
  }

  get listStyle() {
    const { first, total } = this.view;
    return htmlSafe(
      `height: ${total}px; padding-top: ${first * ROW_HEIGHT}px; box-sizing: border-box;`,
    );
  }
}
