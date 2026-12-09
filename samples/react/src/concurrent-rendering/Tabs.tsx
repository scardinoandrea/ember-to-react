import { useState, useTransition } from 'react';

type Tab = 'posts' | 'comments';

function Panel({ tab }: { tab: Tab }) {
  return <p>Showing {tab}</p>;
}

// #region show
export function Tabs() {
  const [tab, setTab] = useState<Tab>('posts');
  const [, startTransition] = useTransition();

  const select = (next: Tab) => startTransition(() => setTab(next));

  return (
    <>
      <button type="button" onClick={() => select('posts')}>
        Posts
      </button>
      <button type="button" onClick={() => select('comments')}>
        Comments
      </button>
      <Panel tab={tab} />
    </>
  );
}
// #endregion
