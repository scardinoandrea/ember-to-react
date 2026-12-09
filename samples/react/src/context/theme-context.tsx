import { createContext, use, useState, type ReactNode } from 'react';

type Mode = 'light' | 'dark';
interface Theme {
  mode: Mode;
  toggle: () => void;
}

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('light');
  const toggle = () => setMode((m) => (m === 'light' ? 'dark' : 'light'));
  return <ThemeContext value={{ mode, toggle }}>{children}</ThemeContext>;
}

export function useTheme(): Theme {
  const theme = use(ThemeContext);
  if (!theme) throw new Error('useTheme needs a ThemeProvider above it');
  return theme;
}
