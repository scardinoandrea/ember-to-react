import type { ReactNode } from 'react';

/** Retro window title bar (design 5.7): three decorative dots + mono title. */
export function TitleBar({
  tone,
  title,
  children,
}: {
  tone?: 'sage' | 'sky';
  title?: string;
  children?: ReactNode;
}) {
  return (
    <div className={`titlebar${tone ? ` ${tone}` : ''}`}>
      <span className="dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {title !== undefined && <span className="lcd">{title}</span>}
      {children}
    </div>
  );
}
