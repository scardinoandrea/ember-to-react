import Model, { attr, hasMany, type HasMany } from '@ember-data/model';
import type { Type } from '@warp-drive/core-types/symbols';
import type Post from './post.ts';

// #region show
export default class User extends Model {
  @attr('string') declare name: string;
  @attr('date') declare createdAt: Date;
  @hasMany<Post>('post', { async: false, inverse: 'author' }) declare posts: HasMany<Post>;

  declare [Type]: 'user';
}
// #endregion
