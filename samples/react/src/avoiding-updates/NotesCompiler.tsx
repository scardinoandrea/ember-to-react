import { useState } from 'react';

function Results({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Notes() {
  const [draft, setDraft] = useState('');
  const items = ['alpha', 'beta', 'gamma'];

  return (
    <>
      <input aria-label="Draft" value={draft} onChange={(event) => setDraft(event.target.value)} />
      <p>Draft: {draft}</p>
      <Results items={items} />
    </>
  );
}
