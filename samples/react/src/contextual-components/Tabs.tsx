import { createContext, use, useState, type ReactNode } from 'react';

interface TabsContextValue {
  active: string;
  select: (id: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

// #region show
function Tab({ id, children }: { id: string; children: ReactNode }) {
  const tabs = use(TabsContext);
  if (!tabs) throw new Error('Tab must be used inside Tabs');
  return (
    <button
      type="button"
      role="tab"
      aria-selected={tabs.active === id}
      onClick={() => tabs.select(id)}
    >
      {children}
    </button>
  );
}

export function Tabs({ initial, children }: { initial: string; children: ReactNode }) {
  const [active, setActive] = useState(initial);
  return (
    <TabsContext value={{ active, select: setActive }}>
      <div role="tablist">{children}</div>
    </TabsContext>
  );
}

Tabs.Tab = Tab;
// #endregion
