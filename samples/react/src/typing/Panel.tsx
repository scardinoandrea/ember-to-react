import type { ComponentProps, ReactNode } from 'react';

type PanelProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: string;
  collapsed?: boolean;
  children?: ReactNode;
};

export function Panel({ title, collapsed, children, ...rest }: PanelProps) {
  return (
    <section {...rest}>
      <h2>{title}</h2>
      {collapsed ? null : children}
    </section>
  );
}
