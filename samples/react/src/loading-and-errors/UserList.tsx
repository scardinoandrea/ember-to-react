import { useQuery } from '@tanstack/react-query';

interface Props {
  load: () => Promise<string[]>;
}

// #region show
export function UserList({ load }: Props) {
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ['user-names'],
    queryFn: () => load(),
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) {
    return (
      <>
        <p role="alert">Could not load users.</p>
        <button type="button" onClick={() => void refetch()}>
          Retry
        </button>
      </>
    );
  }
  return (
    <ul>
      {data.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
// #endregion
