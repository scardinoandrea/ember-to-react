import type { ComponentProps, ReactNode } from 'react';

type CardProps = Omit<ComponentProps<'article'>, 'title'> & {
  title: string;
  children?: ReactNode;
};

export function Card({ title, children, ...rest }: CardProps) {
  return (
    <article {...rest}>
      <h3>{title}</h3>
      {children}
    </article>
  );
}
