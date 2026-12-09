import { createContext } from 'react';

export interface Features {
  betaSearch: boolean;
}

export const FeaturesContext = createContext<Features>({ betaSearch: false });
