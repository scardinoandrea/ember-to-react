interface UserBadgeProps {
  name: string;
  role?: string;
}

export function UserBadge({ name, role = 'member' }: UserBadgeProps) {
  const initials = name.slice(0, 2).toUpperCase();

  return (
    <p>
      {initials} {name} ({role})
    </p>
  );
}
