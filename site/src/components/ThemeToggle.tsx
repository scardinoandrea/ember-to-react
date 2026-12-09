import { lazy, Suspense, useRef, useState, useSyncExternalStore } from 'react';
import { readTheme, writeTheme, type Theme } from '../lib/prefs';
import { MoonIcon, SunIcon } from './Icons';

const EasterEgg = lazy(() => import('./EasterEgg'));
const STREAK = 5;
const WINDOW_MS = 3000;

/** Paper / Rock toggle (design 4 #15). Five clicks within 3 s open the game. */
function subscribeTheme(onChange: () => void): () => void {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
}

export function ThemeToggle() {
  // The <html data-theme> attribute is the store; server render and hydration both say "Paper".
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => 'paper' as Theme);
  const [game, setGame] = useState(false);
  const clicks = useRef<number[]>([]);
  const themeBeforeStreak = useRef<Theme>('paper');
  const button = useRef<HTMLButtonElement>(null);

  const onClick = () => {
    const now = Date.now();
    const recent = clicks.current.filter((t) => now - t < WINDOW_MS);
    if (recent.length === 0) themeBeforeStreak.current = readTheme();
    recent.push(now);
    clicks.current = recent;
    if (recent.length >= STREAK) {
      clicks.current = [];
      // Opening the game restores the theme from before the streak.
      writeTheme(themeBeforeStreak.current);
      setGame(true);
      return;
    }
    const next: Theme = readTheme() === 'paper' ? 'rock' : 'paper';
    writeTheme(next);
  };

  return (
    <>
      <button
        ref={button}
        type="button"
        className="btn sm theme-toggle"
        onClick={onClick}
        aria-label={`Theme: ${theme === 'paper' ? 'Paper' : 'Rock'}. Switch to ${theme === 'paper' ? 'Rock' : 'Paper'}`}
      >
        {theme === 'paper' ? <SunIcon /> : <MoonIcon />}
        <span className="t">{theme === 'paper' ? 'Paper' : 'Rock'}</span>
      </button>
      {game && (
        <Suspense fallback={null}>
          <EasterEgg
            onClose={() => {
              setGame(false);
              button.current?.focus();
            }}
          />
        </Suspense>
      )}
    </>
  );
}
