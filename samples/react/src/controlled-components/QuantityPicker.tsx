interface QuantityPickerProps {
  value: number;
  onChange: (value: number) => void;
}

export function QuantityPicker({ value, onChange }: QuantityPickerProps) {
  return (
    <>
      <button type="button" onClick={() => onChange(Math.max(0, value - 1))}>
        -
      </button>
      <output>{value}</output>
      <button type="button" onClick={() => onChange(value + 1)}>
        +
      </button>
    </>
  );
}
