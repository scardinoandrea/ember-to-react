import { useState } from 'react';

interface Props {
  names: string[];
}

export function FilteredList({ names }: Props) {
  const [filter, setFilter] = useState('');
  const visible = names.filter((name) => name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <>
      <input aria-label="Filter names" value={filter} onChange={(e) => setFilter(e.target.value)} />
      <ul>
        {visible.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </>
  );
}
