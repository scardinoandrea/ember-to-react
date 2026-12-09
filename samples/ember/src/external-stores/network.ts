import Service from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { registerDestructor } from '@ember/destroyable';
import type Owner from '@ember/owner';

export default class NetworkService extends Service {
  @tracked isOnline = navigator.onLine;

  constructor(owner: Owner) {
    super(owner);
    const update = (): void => {
      this.isOnline = navigator.onLine;
    };
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    registerDestructor(this, () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    });
  }
}
