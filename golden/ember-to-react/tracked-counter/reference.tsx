import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  const label = count === 1 ? 'time' : 'times';

  return (
    <button type="button" onClick={() => setCount((c) => c + 1)}>
      Clicked {count} {label}
    </button>
  );
}
