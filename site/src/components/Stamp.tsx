import type { Strength } from '../lib/content-types';

const SYMBOL: Record<Strength, string> = { direct: '=', partial: '≈', none: '≠' };
const WORD: Record<Strength, string> = { direct: 'Direct', partial: 'Partial', none: 'None' };
const MD_WORD: Record<Strength, string> = {
  direct: 'Direct match',
  partial: 'Partial match',
  none: 'No 1:1 match',
};

/** Match stamp (design 4 #1): symbol + word + border style, never colour alone. */
export function Stamp({ strength, size = 'sm' }: { strength: Strength; size?: 'sm' | 'md' }) {
  return (
    <span className={`stamp ${strength}${size === 'md' ? ' md' : ''}`}>
      <span className="sym" aria-hidden="true">
        {SYMBOL[strength]}
      </span>
      {size === 'md' ? MD_WORD[strength] : WORD[strength]}
    </span>
  );
}

export function StrengthSymbol({ strength }: { strength: Strength }) {
  return (
    <span className="sym" title={WORD[strength]}>
      <span aria-hidden="true">{SYMBOL[strength]}</span>
      <span className="sr-only">{WORD[strength]} match</span>
    </span>
  );
}
