import { RouterProvider } from '@tanstack/react-router';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { makeRouter } from './router';

const router = makeRouter();
const root = document.getElementById('root');

async function start() {
  if (!root) return;
  const prerendered = root.firstElementChild !== null;
  // Match the server tree on hydration (no root Suspense boundary). No dehydrated state: loaders rerun on the client.
  if (prerendered) router.ssr = { manifest: undefined };
  await router.load();
  const app = (
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
  // Prerendered pages hydrate; the dev server serves an empty root.
  if (prerendered) hydrateRoot(root, app);
  else createRoot(root).render(app);
}

void start();
