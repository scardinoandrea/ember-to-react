import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';
import { htmlSafe } from '@ember/template';

const ROW_HEIGHT = 24;
const VIEWPORT = 240;
const ROW_COUNT = Math.ceil(VIEWPORT / ROW_HEIGHT) + 1;

// #region show
class WindowView {
  @tracked first = 0;
  count: () => number;

  constructor(count: () => number) {
    this.count = count;
  }

  get last(): number {
    return Math.min(this.count(), this.first + ROW_COUNT);
  }

  get total(): number {
    return this.count() * ROW_HEIGHT;
  }

  onScroll = (event: Event): void => {
    this.first = Math.floor((event.currentTarget as HTMLElement).scrollTop / ROW_HEIGHT);
  };
}

export default class WindowedList extends Component<{ Args: { items: string[] } }> {
  view = new WindowView(() => this.args.items.length);

  get visible(): string[] {
    return this.args.items.slice(this.view.first, this.view.last);
  }

  get listStyle() {
    const { first, total } = this.view;
    return htmlSafe(`height: ${total}px; padding-top: ${first * ROW_HEIGHT}px; box-sizing: border-box;`);
  }

  <template>
    <div style="height: 240px; overflow: auto;" {{on "scroll" this.view.onScroll}}>
      <ul style={{this.listStyle}}>
        {{#each this.visible as |item|}}<li style="height: 24px;">{{item}}</li>{{/each}}
      </ul>
    </div>
  </template>
}
// #endregion
