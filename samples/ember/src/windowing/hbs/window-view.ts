import { tracked } from '@glimmer/tracking';

export const ROW_HEIGHT = 24;
const VIEWPORT = 240;
const ROW_COUNT = Math.ceil(VIEWPORT / ROW_HEIGHT) + 1;

export class WindowView {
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
