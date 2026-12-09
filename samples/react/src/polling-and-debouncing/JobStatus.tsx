import { useQuery } from '@tanstack/react-query';

interface Props {
  fetchStatus: () => Promise<string>;
}

export function JobStatus({ fetchStatus }: Props) {
  const { data: status = 'queued' } = useQuery({
    queryKey: ['job-status'],
    queryFn: fetchStatus,
    // Return false to stop polling once the job is done.
    refetchInterval: (query) => (query.state.data === 'done' ? false : 5000),
  });

  return <p>Job: {status}</p>;
}
