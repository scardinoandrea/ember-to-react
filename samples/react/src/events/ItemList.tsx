import { useState } from 'react';

export function ItemList() {
  const [items, setItems] = useState(['milk', 'bread', 'eggs']);

  const remove = (name: string) => {
    setItems(items.filter((item) => item !== name));
  };

  return (
    <ul>
      {items.map((item) => (
        <li key={item}>
          {item}{' '}
          <button type="button" onClick={() => remove(item)}>
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
}
