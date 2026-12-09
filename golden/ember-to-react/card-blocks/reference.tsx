import type { ReactNode } from 'react';

type Props = { title: string; children: ReactNode; footer?: ReactNode };

export function Card({ title, children, footer }: Props) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {children}
      {footer && <footer>{footer}</footer>}
    </section>
  );
}
