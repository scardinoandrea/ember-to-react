import { useEffect, useRef } from 'react';

interface Props {
  onTick: (count: number) => void;
}

export function Ticker({ onTick }: Props) {
  // #region show
  const latest = useRef(onTick);
  useEffect(() => {
    latest.current = onTick;
  });

  useEffect(() => {
    let count = 0;
    const id = setInterval(() => {
      count += 1;
      latest.current(count);
    }, 1000);
    return () => clearInterval(id);
  }, []);
  // #endregion

  return <p>Ticking every second</p>;
}
