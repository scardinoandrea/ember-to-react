import { useImperativeHandle, useRef, useState, type Ref } from 'react';

export interface SearchBoxHandle {
  focus: () => void;
  clear: () => void;
}

export function SearchBox({ ref }: { ref: Ref<SearchBoxHandle> }) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // #region show
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    clear: () => setValue(''),
  }));
  // #endregion

  return (
    <input
      ref={inputRef}
      aria-label="Search"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}
