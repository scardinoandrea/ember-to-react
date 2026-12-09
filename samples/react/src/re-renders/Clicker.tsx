import { useState, type ReactNode } from 'react';

// #region show
export function Clicker({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);

  return (
    <>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Clicked {count}
      </button>
      {children}
    </>
  );
}

export function Report() {
  return <p>Quarterly report</p>;
}

export function Page() {
  return (
    <Clicker>
      <Report />
    </Clicker>
  );
}
// #endregion
