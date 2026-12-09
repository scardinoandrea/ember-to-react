import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { on } from '@ember/modifier';

// #region show
// Every Ember component runs in the browser, so no boundary is needed.
export default class LikeButton extends Component {
  @tracked likes = 0;

  like = (): void => {
    this.likes++;
  };

  <template>
    <button type="button" {{on "click" this.like}}>Likes: {{this.likes}}</button>
  </template>
}
// #endregion
