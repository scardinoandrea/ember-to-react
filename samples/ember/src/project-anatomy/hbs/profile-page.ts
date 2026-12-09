import Component from '@glimmer/component';

interface Signature {
  Args: { name: string; role: string };
}

// The resolver finds <UserBadge /> from app/components/user-badge.
export default class ProfilePage extends Component<Signature> {}
