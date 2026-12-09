import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type Store from '@ember-data/store';
import { findRecord } from '@ember-data/json-api/request';

import Model, { attr } from '@ember-data/model';
import type { Type } from '@warp-drive/core-types/symbols';

class User extends Model {
  @attr('string') declare name: string;
  declare [Type]: 'user';
}

export default class UserRoute extends Route {
  @service declare store: Store;

  override async model(params: { user_id: string }) {
    const { content } = await this.store.request(findRecord<User>('user', params.user_id));
    return content.data;
  }
}
