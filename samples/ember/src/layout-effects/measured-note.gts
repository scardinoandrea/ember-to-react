import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { guidFor } from '@ember/object/internals';
import { schedule } from '@ember/runloop';
import type Owner from '@ember/owner';

export default class MeasuredNote extends Component {
  @tracked height = 0;
  id = guidFor(this);

  constructor(owner: Owner, args: object) {
    super(owner, args);
    // #region show
    schedule('afterRender', () => {
      this.height = document.getElementById(this.id)?.offsetHeight ?? 0;
    });
    // #endregion
  }

  <template>
    <p id={{this.id}}>Notes can wrap onto several lines.</p>
    <small>Measured height: {{this.height}} px</small>
  </template>
}
