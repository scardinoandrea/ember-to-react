import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useDebouncedValue } from './useDebouncedValue';

interface Props {
  search: (term: string, signal: AbortSignal) => Promise<string[]>;
}

export function DebouncedSearch({ search }: Props) {
  const [term, setTerm] = useState('');
  const debouncedTerm = useDebouncedValue(term, 250);
  const { data = [], isFetching } = useQuery({
    queryKey: ['user-search', debouncedTerm],
    queryFn: ({ signal }) => search(debouncedTerm, signal),
    placeholderData: keepPreviousData,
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
