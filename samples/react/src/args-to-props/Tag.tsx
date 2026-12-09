import type { ComponentProps } from 'react';

type TagProps = ComponentProps<'span'> & { label: string };

export function Tag({ label, ...rest }: TagProps) {
  return <span {...rest}>{label}</span>;
}
