import { use } from 'react';
import { FeaturesContext } from './features';

export function App() {
  const features = use(FeaturesContext);

  return <p>Beta search is {features.betaSearch ? 'on' : 'off'}</p>;
}
