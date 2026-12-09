import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { App } from './App';
import { FeaturesContext } from './features';

const queryClient = new QueryClient();
const features = { betaSearch: true };

document.documentElement.lang = 'en';

const container = document.getElementById('root');
if (!container) throw new Error('Missing #root element');

createRoot(container).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <FeaturesContext value={features}>
        <App />
      </FeaturesContext>
    </QueryClientProvider>
  </StrictMode>,
);
