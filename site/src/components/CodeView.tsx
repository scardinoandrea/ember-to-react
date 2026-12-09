import { forwardRef } from 'react';
import type { CodeFile } from '../lib/content-types';

/** Highlighted code from build-time tokens. Scrollable, focusable and labelled (design 6 #9). */
export const CodeView = forwardRef<
  HTMLPreElement,
  { file: CodeFile; label: string; expanded?: boolean }
>(function CodeView({ file, label, expanded = false }, ref) {
  return (
    <pre
      ref={ref}
      tabIndex={0}
      aria-label={label}
      translate="no"
      className={expanded ? 'expanded' : undefined}
    >
      <code>
        {file.lines.map((line, i) => (
          <span className="ln" key={i}>
            {line.map((tok, j) =>
              tok.c ? (
                <span key={j} className={`t-${tok.c}`}>
                  {tok.t}
                </span>
              ) : (
                tok.t
              ),
            )}
            {'\n'}
          </span>
        ))}
      </code>
    </pre>
  );
});

export function selectContents(el: HTMLElement | null): void {
  if (!el) return;
  const range = document.createRange();
  range.selectNodeContents(el);
  const sel = window.getSelection();
  sel?.removeAllRanges();
  sel?.addRange(range);
}
