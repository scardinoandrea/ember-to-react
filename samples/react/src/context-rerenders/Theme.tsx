import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

// #region show
type Mode = 'light' | 'dark';
interface Theme {
  mode: Mode;
  toggle: () => void;
}

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('light');
  const value = useMemo(
    () => ({ mode, toggle: () => setMode((m) => (m === 'light' ? 'dark' : 'light')) }),
    [mode],
  );
  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function ThemeButton() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('ThemeButton needs a ThemeProvider');
  return (
    <button type="button" onClick={theme.toggle}>
      Mode: {theme.mode}
    </button>
  );
}
// #endregion
