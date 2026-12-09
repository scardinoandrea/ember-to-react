import type { ComponentType } from 'react';

interface IconButtonProps {
  label: string;
  icon: ComponentType;
}

export function IconButton({ label, icon: Icon }: IconButtonProps) {
  return (
    <button type="button">
      <Icon /> {label}
    </button>
  );
}
