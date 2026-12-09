import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

export function ReplyBox() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const show = () => {
    flushSync(() => setOpen(true));
    inputRef.current?.focus();
  };

  return open ? (
    <input ref={inputRef} aria-label="Reply" />
  ) : (
    <button type="button" onClick={show}>
      Reply
    </button>
  );
}
