/* eslint-disable no-restricted-syntax -- sample code is never rendered by this site; its CSP rule does not apply */
import { useState } from 'react';

const ROW_HEIGHT = 24;
const VIEWPORT = 240;
const ROW_COUNT = Math.ceil(VIEWPORT / ROW_HEIGHT) + 1;

// #region show
export function WindowedList({ items }: { items: string[] }) {
  const [first, setFirst] = useState(0);
  const total = items.length * ROW_HEIGHT;

  return (
    <div
      style={{ height: VIEWPORT, overflow: 'auto' }}
      onScroll={(e) => setFirst(Math.floor(e.currentTarget.scrollTop / ROW_HEIGHT))}
    >
      <ul style={{ height: total, paddingTop: first * ROW_HEIGHT, boxSizing: 'border-box' }}>
        {items.slice(first, first + ROW_COUNT).map((item) => (
          <li key={item} style={{ height: ROW_HEIGHT }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
// #endregion
