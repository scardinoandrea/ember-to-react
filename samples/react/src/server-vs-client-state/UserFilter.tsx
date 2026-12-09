import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { usersQuery } from '../queries/useUsers';

// #region show
export function UserFilter() {
  const [filter, setFilter] = useState(''); // client state
  const { data: users = [] } = useQuery(usersQuery('')); // server state

  const visible = users.filter((user) => user.name.includes(filter));

  return (
    <>
      <input aria-label="Filter users" value={filter} onChange={(e) => setFilter(e.target.value)} />
      <ul>
        {visible.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>
  );
}
// #endregion
