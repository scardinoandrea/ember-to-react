import { useMutation } from '@tanstack/react-query';

type Settings = Record<string, unknown>;

export function SaveButton({ settings }: { settings: Settings }) {
  const save = useMutation({
    mutationFn: async (body: Settings) => {
      await fetch('/api/settings', { method: 'PUT', body: JSON.stringify(body) });
    },
  });
  return (
    <button type="button" disabled={save.isPending} onClick={() => save.mutate(settings)}>
      {save.isPending ? 'Saving...' : 'Save'}
    </button>
  );
}
