import { useState } from 'react';

// #region show
export function SortedNumbers({ numbers }: { numbers: number[] }) {
  const [sorted, setSorted] = useState<number[]>([]);

  const sort = () => {
    const worker = new Worker(new URL('./sort.worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (event: MessageEvent<number[]>) => {
      setSorted(event.data);
      worker.terminate();
    };
    worker.postMessage(numbers);
  };

  return (
    <>
      <button type="button" onClick={sort}>
        Sort in a worker
      </button>
      <p>{sorted.join(', ')}</p>
    </>
  );
}
// #endregion
