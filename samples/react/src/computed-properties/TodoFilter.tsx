import { useMemo, useState } from 'react';

const TODOS = ['buy milk', 'write docs', 'walk dog', 'water plants'];

export function TodoFilter() {
  const [query, setQuery] = useState('');
  const matches = useMemo(() => TODOS.filter((todo) => todo.includes(query)), [query]);

  return (
    <>
      <input
        type="search"
        aria-label="Filter"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <ul>
        {matches.map((todo) => (
          <li key={todo}>{todo}</li>
        ))}
      </ul>
    </>
  );
}
