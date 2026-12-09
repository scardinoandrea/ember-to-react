import Route from '@ember/routing/route';

// #region show
export default class UserRoute extends Route {
  override model(params: { user_id: string }) {
    return { id: params.user_id };
  }
}
// #endregion
