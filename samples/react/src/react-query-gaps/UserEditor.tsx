import { useState } from 'react';
import type { User } from '../queries/useUsers';

// #region show
export function UserEditor({ user }: { user: User }) {
  const [name, setName] = useState(user.name);
  const isDirty = name !== user.name;

  return (
    <>
      <input aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} />
      {isDirty && (
        <button type="button" onClick={() => setName(user.name)}>
          Discard
        </button>
      )}
    </>
  );
}
// #endregion
