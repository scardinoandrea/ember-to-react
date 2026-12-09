import { useState } from 'react';

// #region show
interface FlexiblePickerProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
}

export function FlexiblePicker({
  value: controlled,
  defaultValue = 0,
  onChange,
}: FlexiblePickerProps) {
  const [internal, setInternal] = useState(defaultValue);
  const value = controlled ?? internal;

  const increment = () => {
    const next = value + 1;
    if (controlled === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <>
      <output>{value}</output>
      <button type="button" onClick={increment}>
        +
      </button>
    </>
  );
}
// #endregion
