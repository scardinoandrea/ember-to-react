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
    schedule('afterRender', () => {
      this.height = document.getElementById(this.id)?.offsetHeight ?? 0;
    });
  }
}
