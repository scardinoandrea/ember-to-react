import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

interface Signature {
  Args: { onChange?: (liked: boolean) => void };
}

export default class LikeButton extends Component<Signature> {
  @tracked liked = false;

  toggle = (): void => {
    this.liked = !this.liked;
    this.args.onChange?.(this.liked);
  };
}
