import Model, { attr, belongsTo } from '@ember-data/model';
import type { Type } from '@warp-drive/core-types/symbols';
import type User from './user.ts';

export default class Post extends Model {
  @attr('string') declare title: string;
  @belongsTo<User>('user', { async: false, inverse: 'posts' }) declare author: User;

  declare [Type]: 'post';
}
