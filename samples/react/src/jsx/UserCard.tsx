import type { ComponentProps } from 'react';

interface Props extends ComponentProps<'section'> {
  name: string;
  email: string;
  unread: number;
}

export function UserCard({ name, email, unread, ...rest }: Props) {
  const hasUnread = unread > 0;

  return (
    <section {...rest}>
      <h2>{name}</h2>
      <a href={`mailto:${email}`}>{email}</a>
      <p>{hasUnread ? unread : 'No'} unread</p>
    </section>
  );
}
