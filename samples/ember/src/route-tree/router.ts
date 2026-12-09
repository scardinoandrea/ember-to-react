import EmberRouter from '@ember/routing/router';

// #region show
export default class Router extends EmberRouter {
  override location = 'history';
  override rootURL = '/';
}

Router.map(function () {
  this.route('users', function () {
    this.route('user', { path: ':user_id' });
  });
});
// #endregion
