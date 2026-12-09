import { useOptimistic, useState } from 'react';
import { saveNote, type Note } from './api';
import { SubmitButton } from './SubmitButton';

export function Notes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [shown, addShown] = useOptimistic(notes, (current, next: Note) => [...current, next]);

  // #region show
  async function add(formData: FormData) {
    const text = String(formData.get('text') ?? '');
    addShown({ id: crypto.randomUUID(), text, pending: true });
    const saved = await saveNote(text);
    setNotes((current) => [...current, saved]);
  }
  // #endregion

  return (
    <form action={add}>
      <input name="text" aria-label="Note" />
      <SubmitButton label="Post" />
      <ul>
        {shown.map((note) => (
          <li key={note.id}>
            {note.text}
            {note.pending && ' (sending...)'}
          </li>
        ))}
      </ul>
    </form>
  );
}
