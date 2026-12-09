import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class WidthReader extends Component {
  @tracked width = 0;

  setWidth = (width: number): void => {
    this.width = Math.round(width);
  };
}
