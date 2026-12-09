import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { registerDestructor } from '@ember/destroyable';
import type Owner from '@ember/owner';

export default class Clock extends Component {
  @tracked seconds = 0;

  constructor(owner: Owner, args: object) {
    super(owner, args);
    // #region show
    const id = setInterval(() => {
      this.seconds++;
    }, 1000);
    registerDestructor(this, () => clearInterval(id));
    // #endregion
  }

  <template>
    <p>Open for {{this.seconds}} s</p>
  </template>
}
