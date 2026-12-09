import { Suspense, useState, useTransition } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';

interface Props {
  loadTab: (tab: string) => Promise<string[]>;
}

const tabs = ['posts', 'comments'];

function TabList({ tab, loadTab, busy }: Props & { tab: string; busy: boolean }) {
  const { data: items } = useSuspenseQuery({ queryKey: ['tab', tab], queryFn: () => loadTab(tab) });
  return (
    <ul aria-busy={busy}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Tabs({ loadTab }: Props) {
  const [tab, setTab] = useState('posts');
  const [isPending, startTransition] = useTransition();

  return (
    <>
      {tabs.map((name) => (
        <button key={name} type="button" onClick={() => startTransition(() => setTab(name))}>
          {name}
        </button>
      ))}
      <Suspense fallback={<p>Loading...</p>}>
        <TabList tab={tab} loadTab={loadTab} busy={isPending} />
      </Suspense>
    </>
  );
}
