import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import sizeObserver from './size-observer.ts';

export default class WidthReader extends Component {
  @tracked width = 0;

  setWidth = (width: number): void => {
    this.width = Math.round(width);
  };

  <template>
    <div {{sizeObserver this.setWidth}}>Width: {{this.width}} px</div>
  </template>
}
