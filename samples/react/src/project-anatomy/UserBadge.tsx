interface Props {
  name: string;
}

export function UserBadge({ name }: Props) {
  return <strong>{name}</strong>;
}
