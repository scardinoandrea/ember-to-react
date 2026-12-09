import { useEffect, useRef, useState, type ReactNode } from 'react';
import { copyText } from '../lib/clipboard';
import { announce } from '../lib/live';
import { CheckIcon, CopyIcon } from './Icons';

type Status = 'idle' | 'copied' | 'failed';

/**
 * Copies a build-time string (M-04). "Copied" stays >= 1.5 s and is announced politely.
 * On failure the label asks for Ctrl C and `onFail` can select the text.
 */
export function CopyButton({
  text,
  label = 'Copy',
  copiedLabel = 'Copied',
  className = 'btn sm',
  icon = true,
  onCopied,
  onFail,
  children,
  describedBy,
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  icon?: boolean;
  onCopied?: () => void;
  onFail?: () => void;
  children?: ReactNode;
  describedBy?: string;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = async () => {
    const ok = await copyText(text);
    setStatus(ok ? 'copied' : 'failed');
    announce(ok ? copiedLabel : 'Copy failed. Press Ctrl C to copy.');
    if (ok) onCopied?.();
    else onFail?.();
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 2000);
  };

  return (
    <button
      type="button"
      className={className}
      onClick={() => void onClick()}
      aria-describedby={describedBy}
    >
      {icon && (status === 'copied' ? <CheckIcon /> : <CopyIcon />)}
      <span>
        {status === 'copied' ? copiedLabel : status === 'failed' ? 'Press Ctrl C to copy' : label}
      </span>
      {children}
    </button>
  );
}
