import Component from '@glimmer/component';
import type User from '../user.ts';

interface Signature {
  Args: { user: User };
}

// #region show
export default class UserPosts extends Component<Signature> {}
// #endregion
