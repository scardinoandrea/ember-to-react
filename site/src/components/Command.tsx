import { CopyButton } from './CopyButton';

/** Command block (design 4 #17): ASCII-only, `$` prompt glyph, Copy at the right. */
export function Command({ text }: { text: string }) {
  return (
    <div className="cmd inset">
      <span className="pr" aria-hidden="true">
        $
      </span>
      <code translate="no">{text}</code>
      <CopyButton text={text} />
    </div>
  );
}
