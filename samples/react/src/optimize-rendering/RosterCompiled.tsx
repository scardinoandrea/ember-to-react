interface User {
  id: number;
  name: string;
}

// #region show
function Row({ name }: { name: string }) {
  return <li>{name}</li>;
}

export function Roster({ users }: { users: User[] }) {
  return (
    <ul>
      {users.map((user) => (
        <Row key={user.id} name={user.name} />
      ))}
    </ul>
  );
}
// #endregion
