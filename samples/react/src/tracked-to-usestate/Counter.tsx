import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  const isEven = count % 2 === 0;

  const increment = () => setCount((c) => c + 1);

  return (
    <>
      <p>
        Count: {count} ({isEven ? 'even' : 'odd'})
      </p>
      <button type="button" onClick={increment}>
        Add one
      </button>
    </>
  );
}
