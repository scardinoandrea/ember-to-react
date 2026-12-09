import { useState } from 'react';
import { useKeepLatest } from './useKeepLatest';

interface Props {
  sync: (draft: string) => Promise<void>;
}

export function SyncDraft({ sync }: Props) {
  const [draft, setDraft] = useState('');
  const syncDraft = useKeepLatest(sync);

  return (
    <>
      <input aria-label="Draft" value={draft} onChange={(e) => setDraft(e.target.value)} />
      <button type="button" onClick={() => void syncDraft(draft)}>
        Sync
      </button>
    </>
  );
}
