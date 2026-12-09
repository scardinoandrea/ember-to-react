import { Suspense } from 'react';
import { QueryErrorResetBoundary, useSuspenseQuery } from '@tanstack/react-query';
import { ErrorBoundary } from './ErrorBoundary';

interface Props {
  loadName: () => Promise<string>;
}

// #region show
function UserName({ loadName }: Props) {
  const { data } = useSuspenseQuery({ queryKey: ['user-name'], queryFn: loadName });
  return <p>{data}</p>;
}

export function UserCard({ loadName }: Props) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          onReset={reset} // lets the query fetch again after "Try again"
          fallback={(error, retry) => (
            <>
              <p role="alert">Could not load: {error.message}</p>
              <button type="button" onClick={retry}>
                Try again
              </button>
            </>
          )}
        >
          <Suspense fallback={<p>Loading...</p>}>
            <UserName loadName={loadName} />
          </Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
// #endregion
