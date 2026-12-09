import { useDeferredValue, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

interface Props {
  search: (term: string, signal: AbortSignal) => Promise<string[]>;
}

export function SearchBox({ search }: Props) {
  const [term, setTerm] = useState('');
  const deferredTerm = useDeferredValue(term);
  const { data = [], isFetching } = useQuery({
    queryKey: ['user-search', deferredTerm],
    queryFn: ({ signal }) => search(deferredTerm, signal),
    placeholderData: keepPreviousData, // keep the old list while the new one loads
  });

  return (
    <>
      <input
        type="search"
        aria-label="Search users"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
      {isFetching && <p>Searching...</p>}
      <ul>
        {data.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </>
  );
}
