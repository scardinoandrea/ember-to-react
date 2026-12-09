import { useState, type FormEvent } from 'react';

export function TodoList() {
  const [items, setItems] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const remaining = items.length;

  const add = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setItems([...items, draft]);
    setDraft('');
  };

  return (
    <>
      <form onSubmit={add}>
        <input aria-label="New todo" value={draft} onChange={(e) => setDraft(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      <p>{remaining} to do</p>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  );
}
