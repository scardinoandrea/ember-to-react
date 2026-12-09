import { memo, useState } from 'react';

// #region show
const Results = memo(function Results({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
});

export function DraftBox({ items }: { items: string[] }) {
  const [draft, setDraft] = useState('');

  return (
    <>
      <input aria-label="Draft" value={draft} onChange={(e) => setDraft(e.target.value)} />
      <Results items={items} />
    </>
  );
}
// #endregion
