import { useEffect, useEffectEvent } from 'react';

interface Props {
  onTick: (count: number) => void;
}

export function Ticker({ onTick }: Props) {
  // #region show
  const handleTick = useEffectEvent((count: number) => onTick(count));

  useEffect(() => {
    let count = 0;
    const id = setInterval(() => {
      count += 1;
      handleTick(count);
    }, 1000);
    return () => clearInterval(id);
  }, []);
  // #endregion

  return <p>Ticking every second</p>;
}
