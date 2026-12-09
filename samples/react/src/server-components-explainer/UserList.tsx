import { listUsers } from './db';

// #region show
// No 'use client' at the top: this is a Server Component.
// It runs on the server, so its code and `listUsers` never reach the browser.
export async function UserList() {
  const users = await listUsers();

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
// #endregion
