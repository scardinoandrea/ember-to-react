import type { ReactNode } from 'react';

interface DialogProps {
  header: ReactNode;
  body: ReactNode;
  footer?: ReactNode;
}

export function Dialog({ header, body, footer }: DialogProps) {
  return (
    <section role="dialog" aria-label="Dialog">
      <header>{header}</header>
      <div>{body}</div>
      {footer !== undefined && <footer>{footer}</footer>}
    </section>
  );
}
