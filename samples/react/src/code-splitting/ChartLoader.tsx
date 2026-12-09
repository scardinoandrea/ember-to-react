import { lazy, Suspense, useState } from 'react';

// #region show
const Chart = lazy(() => import('./Chart'));

export function ChartLoader() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setVisible(true)}>
        Show chart
      </button>
      {visible && (
        <Suspense fallback={<p>Loading chart...</p>}>
          <Chart />
        </Suspense>
      )}
    </>
  );
}
// #endregion
