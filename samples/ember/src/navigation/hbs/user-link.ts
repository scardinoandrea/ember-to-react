import Component from '@glimmer/component';

interface Signature {
  Args: { userId: string; name: string };
}

// #region show
export default class UserLink extends Component<Signature> {}
// #endregion
