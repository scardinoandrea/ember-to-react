import type { ReactNode } from 'react';

type Props = { heading: string; actions?: ReactNode; children: ReactNode };

export function Panel({ heading, actions, children }: Props) {
  return (
    <div className="panel">
      <header>
        <h3>{heading}</h3>
        {actions}
      </header>
      <div className="panel-body">{children}</div>
    </div>
  );
}
