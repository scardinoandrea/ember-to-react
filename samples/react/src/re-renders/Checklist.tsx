import { useState } from 'react';

// #region show
export function Checklist({ initial }: { initial: string[] }) {
  const [items, setItems] = useState(initial);

  return (
    <>
      <button type="button" onClick={() => setItems((list) => [...list].reverse())}>
        Reverse
      </button>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <label>
              <input type="checkbox" /> {item}
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
// #endregion
