import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

export default class LikeButton extends Component {
  @tracked likes = 0;

  like = (): void => {
    this.likes++;
  };
}
