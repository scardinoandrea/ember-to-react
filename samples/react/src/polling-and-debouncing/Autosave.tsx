import { useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';

interface Props {
  save: (text: string) => Promise<void>;
}

export function Autosave({ save }: Props) {
  const [text, setText] = useState('');
  const saveMutation = useMutation({ mutationFn: save });
  const timer = useRef<number | undefined>(undefined);

  // Stop a pending save if the component goes away.
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onChange = (value: string) => {
    setText(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => saveMutation.mutate(value), 800);
  };

  return <textarea aria-label="Notes" value={text} onChange={(e) => onChange(e.target.value)} />;
}
