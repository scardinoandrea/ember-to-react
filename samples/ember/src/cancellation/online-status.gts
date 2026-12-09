import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import type Owner from '@ember/owner';
import { registerDestructor } from '@ember/destroyable';

export default class OnlineStatus extends Component {
  @tracked online = navigator.onLine;

  constructor(owner: Owner, args: object) {
    super(owner, args);
    const update = (): void => {
      this.online = navigator.onLine;
    };
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    registerDestructor(this, () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    });
  }

  <template><p>{{if this.online "Online" "Offline"}}</p></template>
}
