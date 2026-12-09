// Page-wide variant selection (architecture 3.7). Only the Ember syntax choice is stored, under
// an allowlisted key; Ember Data and React Compiler tabs sync in memory only.
import { useSyncExternalStore } from 'react';

export type Group = 'syntax' | 'data' | 'compiler';
const DEFAULTS: Record<Group, string> = { syntax: 'gts', data: 'request', compiler: 'without' };
const STORED: Partial<Record<Group, { key: string; allowed: readonly string[] }>> = {
  syntax: { key: 'e2r:ember-syntax', allowed: ['gts', 'hbs'] },
};

const state: Record<Group, string> = { ...DEFAULTS };
let loaded = false;
const listeners = new Set<() => void>();

function loadStored(): void {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;
  for (const [group, spec] of Object.entries(STORED) as Array<
    [Group, { key: string; allowed: readonly string[] }]
  >) {
    try {
      const v = window.localStorage.getItem(spec.key);
      if (v && spec.allowed.includes(v)) state[group] = v;
    } catch {
      // Storage blocked: keep the default.
    }
  }
}

export function setVariant(group: Group, value: string): void {
  state[group] = value;
  const spec = STORED[group];
  if (spec && spec.allowed.includes(value)) {
    try {
      window.localStorage.setItem(spec.key, value);
    } catch {
      // Ignore: the choice still applies to this page view.
    }
  }
  for (const l of listeners) l();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** Server render and first client render use the defaults, so hydration always matches. */
export function useVariant(group: Group): string {
  return useSyncExternalStore(
    subscribe,
    () => {
      loadStored();
      return state[group];
    },
    () => DEFAULTS[group],
  );
}

export type Theme = 'paper' | 'rock';
export function readTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'rock' ? 'rock' : 'paper';
}
export function writeTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    window.localStorage.setItem('e2r:theme', theme);
  } catch {
    // Storage blocked: the theme still applies until reload.
  }
}
