import Controller from '@ember/controller';
import { service } from '@ember/service';
import type RouterService from '@ember/routing/router-service';

// #region show
export default class ErrorController extends Controller {
  @service declare router: RouterService;

  retry = (): void => {
    void this.router.refresh();
  };
}
// #endregion
