import { Suspense } from 'react';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';

const textQuery = (url: string) =>
  queryOptions({
    queryKey: ['text', url],
    queryFn: async ({ signal }) => (await fetch(url, { signal })).text(),
  });

function Panel({ url }: { url: string }) {
  const { data } = useSuspenseQuery(textQuery(url));
  return <p>{data}</p>;
}

// Each panel has its own boundary, so each appears as soon as its data arrives.
export function Dashboard() {
  return (
    <>
      <Suspense fallback={<p>Loading stats...</p>}>
        <Panel url="/api/stats" />
      </Suspense>
      <Suspense fallback={<p>Loading activity...</p>}>
        <Panel url="/api/activity" />
      </Suspense>
    </>
  );
}
