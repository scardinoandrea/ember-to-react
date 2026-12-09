import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

interface Signature {
  Args: { onChange?: (liked: boolean) => void };
}

export default class LikeButton extends Component<Signature> {
  @tracked liked = false;

  toggle = (): void => {
    this.liked = !this.liked;
    this.args.onChange?.(this.liked);
  };

  <template>
    <button type="button" aria-pressed={{if this.liked "true" "false"}} {{on "click" this.toggle}}>
      {{if this.liked "Liked" "Like"}}
    </button>
  </template>
}
