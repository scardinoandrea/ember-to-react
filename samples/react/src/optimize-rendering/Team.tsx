import { memo, useCallback, useState } from 'react';

interface User {
  id: number;
  name: string;
}

interface RowProps {
  id: number;
  name: string;
  onRemove: (id: number) => void;
}

// #region show
const Row = memo(function Row({ id, name, onRemove }: RowProps) {
  return (
    <li>
      {name}{' '}
      <button type="button" onClick={() => onRemove(id)}>
        Remove
      </button>
    </li>
  );
});

export function Team({ initial }: { initial: User[] }) {
  const [users, setUsers] = useState(initial);
  const remove = useCallback((id: number) => {
    setUsers((list) => list.filter((user) => user.id !== id));
  }, []);

  return (
    <ul>
      {users.map((user) => (
        <Row key={user.id} id={user.id} name={user.name} onRemove={remove} />
      ))}
    </ul>
  );
}
// #endregion
