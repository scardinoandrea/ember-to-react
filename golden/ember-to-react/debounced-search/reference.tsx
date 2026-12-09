import { useDeferredValue, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

interface Props {
  search: (term: string) => Promise<string[]>;
}

export function CitySearch({ search }: Props) {
  const [term, setTerm] = useState('');
  const deferredTerm = useDeferredValue(term);
  const { data = [], isFetching } = useQuery({
    queryKey: ['cities', deferredTerm],
    queryFn: () => search(deferredTerm),
  });

  return (
    <>
      <input
        type="search"
        aria-label="Search cities"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
      {isFetching && <p>Searching...</p>}
      <ul>
        {data.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
    </>
  );
}
