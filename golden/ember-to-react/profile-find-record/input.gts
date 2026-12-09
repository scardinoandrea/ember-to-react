import Component from '@glimmer/component';
import { service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import type Store from '@ember-data/store';
import type Owner from '@ember/owner';

import Model, { attr } from '@ember-data/model';
import type { Type } from '@warp-drive/core-types/symbols';

class User extends Model {
  @attr('string') declare name: string;
  declare [Type]: 'user';
}

interface Signature {
  Args: { userId: string };
}

export default class ProfileName extends Component<Signature> {
  @service declare store: Store;
  @tracked name = '';

  constructor(owner: Owner, args: Signature['Args']) {
    super(owner, args);
    void this.load();
  }

  async load(): Promise<void> {
    const user = await this.store.findRecord<User>('user', this.args.userId);
    this.name = user.name;
  }

  <template>
    <p>{{if this.name this.name "Loading..."}}</p>
  </template>
}
