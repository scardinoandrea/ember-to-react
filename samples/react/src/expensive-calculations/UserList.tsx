import { useMemo, useState } from 'react';

interface Props {
  users: string[];
  term: string;
}

// #region show
export function UserList({ users, term }: Props) {
  const [expanded, setExpanded] = useState(false);
  const visible = useMemo(
    () => users.filter((user) => user.includes(term)).sort((a, b) => a.localeCompare(b)),
    [users, term],
  );
  const shown = expanded ? visible : visible.slice(0, 5);

  return (
    <>
      <ul>
        {shown.map((user) => (
          <li key={user}>{user}</li>
        ))}
      </ul>
      <button type="button" onClick={() => setExpanded((e) => !e)}>
        {expanded ? 'Show fewer' : 'Show all'}
      </button>
    </>
  );
}
// #endregion
