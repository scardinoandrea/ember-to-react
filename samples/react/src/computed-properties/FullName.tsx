import { useState } from 'react';

export function FullName() {
  const [first, setFirst] = useState('Ada');
  const [last, setLast] = useState('Lovelace');
  const fullName = `${first} ${last}`;

  const swap = () => {
    setFirst(last);
    setLast(first);
  };

  return (
    <>
      <p>{fullName}</p>
      <button type="button" onClick={swap}>
        Swap
      </button>
    </>
  );
}
