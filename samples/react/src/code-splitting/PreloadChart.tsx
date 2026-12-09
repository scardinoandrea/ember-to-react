import { lazy, Suspense, useState } from 'react';

// #region show
const loadChart = () => import('./Chart');
const Chart = lazy(loadChart);

export function PreloadChart() {
  const [visible, setVisible] = useState(false);
  const preload = () => void loadChart();

  return (
    <>
      <button
        type="button"
        onMouseEnter={preload}
        onFocus={preload}
        onClick={() => setVisible(true)}
      >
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
