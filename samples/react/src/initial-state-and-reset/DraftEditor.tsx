import { useState } from 'react';

export function DraftEditor({ initialText }: { initialText: string }) {
  const [draft, setDraft] = useState(initialText);

  return (
    <>
      <input aria-label="Draft" value={draft} onChange={(event) => setDraft(event.target.value)} />
      <button type="button" onClick={() => setDraft(initialText)}>
        Reset
      </button>
    </>
  );
}
