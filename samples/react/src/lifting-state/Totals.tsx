import { useState } from 'react';

interface StepperProps {
  label: string;
  value: number;
  onIncrement: () => void;
}

function Stepper({ label, value, onIncrement }: StepperProps) {
  return (
    <button type="button" onClick={onIncrement}>
      {label}: {value}
    </button>
  );
}

export function Totals() {
  const [adults, setAdults] = useState(0);
  const [kids, setKids] = useState(0);
  const total = adults + kids;

  return (
    <>
      <Stepper label="Adults" value={adults} onIncrement={() => setAdults((n) => n + 1)} />
      <Stepper label="Kids" value={kids} onIncrement={() => setKids((n) => n + 1)} />
      <p>Guests: {total}</p>
    </>
  );
}
