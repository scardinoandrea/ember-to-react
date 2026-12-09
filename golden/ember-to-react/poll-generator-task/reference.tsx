import { useQuery } from '@tanstack/react-query';

type Job = { state: 'queued' | 'running' | 'done' };

export function JobStatus({ jobId }: { jobId: string }) {
  const { data } = useQuery({
    queryKey: ['job', jobId],
    queryFn: async ({ signal }): Promise<Job> => {
      const res = await fetch(`/api/jobs/${jobId}`, { signal });
      return (await res.json()) as Job;
    },
    refetchInterval: (query) => (query.state.data?.state === 'done' ? false : 2000),
  });
  return <>{data?.state === 'done' ? 'Done' : 'Working...'}</>;
}
