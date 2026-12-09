import { useTheme } from './theme-context';

export function ThemeToggle() {
  const theme = useTheme();

  return (
    <button type="button" onClick={theme.toggle}>
      Theme: {theme.mode}
    </button>
  );
}
