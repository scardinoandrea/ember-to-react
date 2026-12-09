import { useLayoutEffect, useRef, useState } from 'react';

export function MeasuredNote() {
  const [height, setHeight] = useState(0);
  const ref = useRef<HTMLParagraphElement>(null);

  // #region show
  useLayoutEffect(() => {
    setHeight(ref.current?.offsetHeight ?? 0);
  }, []);
  // #endregion

  return (
    <>
      <p ref={ref}>Notes can wrap onto several lines.</p>
      <small>Measured height: {height} px</small>
    </>
  );
}
