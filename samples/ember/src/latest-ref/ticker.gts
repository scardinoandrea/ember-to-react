import Component from '@glimmer/component';
import { registerDestructor } from '@ember/destroyable';
import type Owner from '@ember/owner';

interface Signature {
  Args: { onTick: (count: number) => void };
}

export default class Ticker extends Component<Signature> {
  constructor(owner: Owner, args: Signature['Args']) {
    super(owner, args);
    let count = 0;
    // #region show
    const id = setInterval(() => {
      count += 1;
      this.args.onTick(count);
    }, 1000);
    registerDestructor(this, () => clearInterval(id));
    // #endregion
  }

  <template>
    <p>Ticking every second</p>
  </template>
}
