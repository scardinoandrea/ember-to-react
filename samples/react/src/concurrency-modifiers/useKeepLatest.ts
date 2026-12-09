import { useRef } from 'react';

// No library hook does this: run one call at a time, remember only the newest waiting one.
export function useKeepLatest<A>(run: (arg: A) => Promise<void>): (arg: A) => Promise<void> {
  const busy = useRef(false);
  const waiting = useRef<{ arg: A } | null>(null);

  return async (arg) => {
    if (busy.current) {
      waiting.current = { arg };
      return;
    }
    busy.current = true;
    try {
      let next: { arg: A } | null = { arg };
      while (next) {
        await run(next.arg);
        next = waiting.current;
        waiting.current = null;
      }
    } finally {
      busy.current = false;
    }
  };
}
