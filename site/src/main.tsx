// Phase 0 placeholder. The site shell, router and prerender arrive in Phase 1.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  return <p>ember-to-react</p>;
}

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
