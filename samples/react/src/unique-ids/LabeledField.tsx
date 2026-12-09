import { useId } from 'react';

interface Props {
  label: string;
  hint: string;
}

export function LabeledField({ label, hint }: Props) {
  const id = useId();

  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} aria-describedby={`${id}-hint`} />
      <p id={`${id}-hint`}>{hint}</p>
    </>
  );
}
