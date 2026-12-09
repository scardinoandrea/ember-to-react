import { memo, useDeferredValue, useState } from 'react';

interface Props {
  names: string[];
}

// #region show
const NameList = memo(function NameList({ query, names }: { query: string; names: string[] }) {
  const matches = names.filter((name) => name.toLowerCase().includes(query.toLowerCase()));
  return (
    <ul>
      {matches.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
});

export function FilterList({ names }: Props) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  return (
    <>
      <input aria-label="Filter names" value={query} onChange={(e) => setQuery(e.target.value)} />
      <NameList query={deferredQuery} names={names} />
    </>
  );
}
// #endregion
