import { useState } from 'react';

type Props = { onSave: (title: string) => void };

export function TitleEditor({ onSave }: Props) {
  const [title, setTitle] = useState('');

  function save() {
    onSave(title);
    setTitle('');
  }

  return (
    <>
      <input aria-label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <button type="button" onClick={save}>
        Save
      </button>
    </>
  );
}
