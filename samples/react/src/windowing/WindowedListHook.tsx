/* eslint-disable no-restricted-syntax -- sample code is never rendered by this site; its CSP rule does not apply */
import { useState, type UIEvent } from 'react';

const ROW_HEIGHT = 24;
const VIEWPORT = 240;
const ROW_COUNT = Math.ceil(VIEWPORT / ROW_HEIGHT) + 1;

// #region show
function useWindow(count: number) {
  const [first, setFirst] = useState(0);
  const onScroll = (e: UIEvent<HTMLElement>) =>
    setFirst(Math.floor(e.currentTarget.scrollTop / ROW_HEIGHT));
  return { first, last: Math.min(count, first + ROW_COUNT), total: count * ROW_HEIGHT, onScroll };
}

export function WindowedList({ items }: { items: string[] }) {
  const view = useWindow(items.length);

  return (
    <div style={{ height: VIEWPORT, overflow: 'auto' }} onScroll={view.onScroll}>
      <ul
        style={{ height: view.total, paddingTop: view.first * ROW_HEIGHT, boxSizing: 'border-box' }}
      >
        {items.slice(view.first, view.last).map((item) => (
          <li key={item} style={{ height: ROW_HEIGHT }}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
// #endregion
