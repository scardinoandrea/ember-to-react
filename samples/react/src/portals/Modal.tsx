import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface Props {
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ onClose, children }: Props) {
  const destination = document.getElementById('modal-root');
  if (!destination) return null;

  return createPortal(
    <div role="dialog" aria-label="Details">
      {children}
      <button type="button" onClick={onClose}>
        Close
      </button>
    </div>,
    destination,
  );
}
