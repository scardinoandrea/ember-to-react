import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { htmlSafe } from '@ember/template';

const ROW_HEIGHT = 24;
const VIEWPORT = 240;
const ROW_COUNT = Math.ceil(VIEWPORT / ROW_HEIGHT) + 1;

export default class WindowedList extends Component<{ Args: { items: string[] } }> {
  @tracked first = 0;

  get visible(): string[] {
    return this.args.items.slice(this.first, this.first + ROW_COUNT);
  }

  get listStyle() {
    const total = this.args.items.length * ROW_HEIGHT;
    return htmlSafe(
      `height: ${total}px; padding-top: ${this.first * ROW_HEIGHT}px; box-sizing: border-box;`,
    );
  }

  onScroll = (event: Event): void => {
    this.first = Math.floor((event.currentTarget as HTMLElement).scrollTop / ROW_HEIGHT);
  };
}
