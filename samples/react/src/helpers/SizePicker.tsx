import { useState } from 'react';

const PRICES: Record<string, number> = { small: 3, large: 5 };

function formatPrice(value: number): string {
  return `USD ${value.toFixed(2)}`;
}

export function SizePicker() {
  const [chosen, setChosen] = useState('small');
  const price = PRICES[chosen] ?? 0;

  return (
    <>
      <p id={`price-${chosen}`}>{formatPrice(price)}</p>
      <button type="button" onClick={() => setChosen('small')}>
        Small
      </button>
      <button type="button" onClick={() => setChosen('large')}>
        Large
      </button>
    </>
  );
}
