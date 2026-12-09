import { createRouter, type RouterHistory } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';

export function makeRouter(history?: RouterHistory) {
  return createRouter({
    routeTree,
    history,
    basepath: '/ember-to-react',
    trailingSlash: 'always',
    defaultPreload: 'intent',
    // Hash focus and scroll are handled by the root layout (useArrivalFocus).
    scrollRestoration: false,
  });
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof makeRouter>;
  }
}
