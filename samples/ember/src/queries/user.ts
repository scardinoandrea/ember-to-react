import Model, { attr } from '@ember-data/model';
import type { Type } from '@warp-drive/core-types/symbols';

export default class User extends Model {
  @attr('string') declare name: string;
  @attr('string') declare email: string;

  declare [Type]: 'user';
}
