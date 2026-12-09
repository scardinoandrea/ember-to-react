import { UserBadge } from './UserBadge';

interface Props {
  name: string;
  role: string;
}

export function ProfilePage({ name, role }: Props) {
  return (
    <section>
      <UserBadge name={name} />
      <p>{role}</p>
    </section>
  );
}
