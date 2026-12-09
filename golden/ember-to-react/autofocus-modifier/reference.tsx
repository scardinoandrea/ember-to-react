import { useEffect, useRef } from 'react';

export function ReplyBox() {
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') element.blur();
    };
    element.addEventListener('keydown', onKey);
    return () => element.removeEventListener('keydown', onKey);
  }, []);

  return (
    <label>
      Reply
      <textarea ref={ref} />
    </label>
  );
}
