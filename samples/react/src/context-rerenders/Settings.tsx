import { createContext, useContext, type ReactNode } from 'react';

type Mode = 'light' | 'dark';

interface Props {
  mode: Mode;
  size: number;
  children: ReactNode;
}

// #region show
const ModeContext = createContext<Mode>('light');
const SizeContext = createContext(16);

export function SettingsProvider({ mode, size, children }: Props) {
  return (
    <ModeContext value={mode}>
      <SizeContext value={size}>{children}</SizeContext>
    </ModeContext>
  );
}

// Re-renders when the mode changes, but not when the size does.
export function ModeLabel() {
  const mode = useContext(ModeContext);
  return <p>Mode: {mode}</p>;
}
// #endregion
