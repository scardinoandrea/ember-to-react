import { useEffect, useRef, useState } from 'react';

export function WidthReader() {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  // #region show
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  // #endregion

  return <div ref={ref}>Width: {width} px</div>;
}
