import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';

interface Props {
  save: (note: string) => Promise<void>;
}

export function SaveQueue({ save }: Props) {
  const [note, setNote] = useState('');
  // Mutations that share a scope id run one after another.
  const saveMutation = useMutation({ mutationFn: save, scope: { id: 'save-note' } });

  return (
    <>
      <input aria-label="Note" value={note} onChange={(e) => setNote(e.target.value)} />
      <button type="button" onClick={() => saveMutation.mutate(note)}>
        Save
      </button>
      {saveMutation.isPending && <p>Saving...</p>}
    </>
  );
}
