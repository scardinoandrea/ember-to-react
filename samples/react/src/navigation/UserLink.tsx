import { Link } from '@tanstack/react-router';

interface Props {
  userId: string;
  name: string;
}

// #region show
export function UserLink({ userId, name }: Props) {
  return (
    <Link to="/users/$userId" params={{ userId }}>
      {name}
    </Link>
  );
}
// #endregion
