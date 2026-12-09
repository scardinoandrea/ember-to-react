import { useMutation } from '@tanstack/react-query';

interface Props {
  save: () => Promise<void>;
}

export function SaveButton({ save }: Props) {
  const mutation = useMutation({ mutationFn: save });

  return (
    <button
      type="button"
      disabled={mutation.isPending}
      onClick={() => {
        if (!mutation.isPending) mutation.mutate();
      }}
    >
      {mutation.isPending ? 'Saving...' : 'Save'}
    </button>
  );
}
