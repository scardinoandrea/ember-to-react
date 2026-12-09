import type { ReactNode } from 'react';

interface ListProps {
  items: string[];
  children: (item: string) => ReactNode;
}

export function List({ items, children }: ListProps) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{children(item)}</li>
      ))}
    </ul>
  );
}
