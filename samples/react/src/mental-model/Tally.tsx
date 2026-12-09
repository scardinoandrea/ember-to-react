import { useState } from 'react';

export function Tally() {
  const [count, setCount] = useState(0);
  const [note, setNote] = useState('');

  const doubled = count * 2;

  const increment = () => setCount((c) => c + 1);

  return (
    <>
      <p>
        {count} doubled is {doubled}
      </p>
      <button type="button" onClick={increment}>
        Add one
      </button>
      <input aria-label="Note" value={note} onChange={(event) => setNote(event.target.value)} />
      <p>Note: {note}</p>
    </>
  );
}
