interface Props {
  count: number;
}

export function Badge({ count }: Props) {
  if (count <= 0) return null;

  return <span className="badge">{count}</span>;
}
