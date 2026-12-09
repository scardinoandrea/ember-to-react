import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';

// #region show
export default class UsersController extends Controller {
  override queryParams = ['page'];
  @tracked page = 1;

  next = (): void => {
    this.page += 1;
  };
}
// #endregion
