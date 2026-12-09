import { useRef, type KeyboardEvent } from 'react';
import type { Variant } from '../lib/content-types';

/** Tabs pattern with roving tabindex and arrow / Home / End keys (design 4 #4). */
export function VariantTabs({
  label,
  variants,
  selected,
  onSelect,
  idPrefix,
  panelId,
  prefix,
}: {
  label: string;
  variants: Variant[];
  selected: string;
  onSelect: (key: string) => void;
  idPrefix: string;
  panelId: string;
  prefix?: string;
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const last = variants.length - 1;
    const next =
      e.key === 'ArrowRight'
        ? index === last
          ? 0
          : index + 1
        : e.key === 'ArrowLeft'
          ? index === 0
            ? last
            : index - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? last
              : -1;
    if (next < 0) return;
    e.preventDefault();
    const v = variants[next];
    if (!v) return;
    onSelect(v.key);
    refs.current[next]?.focus();
  };
  return (
    <div role="tablist" className="vt" aria-label={label}>
      {prefix && (
        <span className="lcd muted vt-prefix" aria-hidden="true">
          {prefix}
        </span>
      )}
      {variants.map((v, i) => (
        <button
          key={v.key}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="tab"
          id={`${idPrefix}-${v.key}`}
          aria-selected={v.key === selected}
          aria-controls={panelId}
          tabIndex={v.key === selected ? 0 : -1}
          onClick={() => onSelect(v.key)}
          onKeyDown={(e) => onKeyDown(e, i)}
        >
          {v.label}
        </button>
      ))}
    </div>
  );
}
