import { useState } from 'react';
import { DraftEditor } from './DraftEditor';

const NOTES: Record<string, string> = { a: 'Buy milk', b: 'Call Sam' };

export function NoteSwitcher() {
  const [noteId, setNoteId] = useState('a');

  return (
    <>
      <button type="button" onClick={() => setNoteId('a')}>
        Note A
      </button>
      <button type="button" onClick={() => setNoteId('b')}>
        Note B
      </button>
      <DraftEditor key={noteId} initialText={NOTES[noteId] ?? ''} />
    </>
  );
}
