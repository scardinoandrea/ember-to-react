import { useEffect, useRef, useState, type ReactNode } from 'react';
import { copyText } from '../lib/clipboard';
import { announce } from '../lib/live';
import { absoluteUrl } from '../lib/site';

/** "#" button that copies the section URL and updates the address bar (design 2b, 4 #11). */
export function AnchorButton({ path, id, label }: { path: string; id: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const onClick = async () => {
    const ok = await copyText(absoluteUrl(path, id));
    window.history.replaceState(window.history.state, '', `#${id}`);
    announce(ok ? 'Link copied' : 'Copy failed');
    setCopied(ok);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };
  return (
    <span className="anchor-wrap">
      <button
        type="button"
        className="anchor"
        aria-label={`Copy link to section: ${label}`}
        onClick={() => void onClick()}
      >
        #
      </button>
      {copied && (
        <span className="tooltip raised" aria-hidden="true">
          Link copied
        </span>
      )}
    </span>
  );
}

export function Heading({
  depth,
  id,
  path,
  label,
  children,
  kicker,
  className,
}: {
  depth: 2 | 3;
  id: string;
  path: string;
  label: string;
  children: ReactNode;
  kicker?: string;
  className?: string;
}) {
  const H = depth === 2 ? 'h2' : 'h3';
  return (
    <div className={`h-wrap h${depth}-wrap`}>
      <AnchorButton path={path} id={id} label={label} />
      {kicker && <p className="label kicker">{kicker}</p>}
      <H id={id} tabIndex={-1} className={className}>
        {children}
      </H>
    </div>
  );
}
