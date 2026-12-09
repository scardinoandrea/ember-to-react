import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';

// #region show
export default class UsersController extends Controller {
  override queryParams = ['sort'];
  @tracked sort = 'name'; // lives in the URL
  @tracked selected: string | null = null; // survives leaving and returning

  toggleSort = (): void => {
    this.sort = this.sort === 'name' ? 'email' : 'name';
  };

  select = (): void => {
    this.selected = 'first';
  };
}
// #endregion
