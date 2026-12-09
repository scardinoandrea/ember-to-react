import { memo } from 'react';

interface User {
  id: number;
  name: string;
}

// #region show
const Row = memo(
  function Row({ user }: { user: User }) {
    return <li>{user.name}</li>;
  },
  (prev, next) => prev.user.id === next.user.id && prev.user.name === next.user.name,
);

export function Roster({ users }: { users: User[] }) {
  return (
    <ul>
      {users.map((user) => (
        <Row key={user.id} user={user} />
      ))}
    </ul>
  );
}
// #endregion
