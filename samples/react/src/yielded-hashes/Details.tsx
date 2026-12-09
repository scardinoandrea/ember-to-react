import { useDisclosure } from './useDisclosure';

export function Details() {
  const { isOpen, toggleProps } = useDisclosure();

  return (
    <>
      <button type="button" {...toggleProps}>
        Details
      </button>
      {isOpen && <p>Shipping takes two days.</p>}
    </>
  );
}
