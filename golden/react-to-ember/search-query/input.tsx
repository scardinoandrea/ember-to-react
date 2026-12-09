import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

function useDebounced<T>(value: T, ms: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(id);
  }, [value, ms]);
  return debounced;
}

export function BookSearch() {
  const [term, setTerm] = useState('');
  const debounced = useDebounced(term, 300);
  const { data = [], isFetching } = useQuery({
    queryKey: ['books', debounced],
    queryFn: async ({ signal }) => {
      const res = await fetch(`/api/books?q=${encodeURIComponent(debounced)}`, { signal });
      return (await res.json()) as string[];
    },
    enabled: debounced.length > 1,
  });

  return (
    <>
      <input aria-label="Search books" value={term} onChange={(e) => setTerm(e.target.value)} />
      {isFetching && <p>Searching...</p>}
      <ul>
        {data.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
    </>
  );
}
