import { useState } from 'react';

export function useDisclosure() {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen((open) => !open);

  const toggleProps = {
    onClick: toggle,
    'aria-expanded': isOpen,
  };

  return { isOpen, toggle, toggleProps };
}
