import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext } from '@tanstack/react-router';

export interface Session {
  isSignedIn: boolean;
}

export interface RouterContext {
  queryClient: QueryClient;
  session: Session;
}

export const rootRoute = createRootRouteWithContext<RouterContext>()();
