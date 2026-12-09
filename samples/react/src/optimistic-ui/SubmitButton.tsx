import { useFormStatus } from 'react-dom';

interface Props {
  label: string;
}

export function SubmitButton({ label }: Props) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Saving...' : label}
    </button>
  );
}
