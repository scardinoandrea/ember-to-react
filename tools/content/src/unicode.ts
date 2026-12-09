// Hidden-Unicode and ASCII policy (architecture §6.2, security review M-04).
// The same character set is stripped at runtime by the site's sanitizeForClipboard().

/** Characters allowed in prose besides printable ASCII. */
export const PROSE_ALLOWLIST = new Set(['→', '›', '…', '≈', '≠', '—', '‘', '’', '“', '”']);

/** Explicitly forbidden ranges (inclusive), on top of every Cc/Cf character. */
export const FORBIDDEN_RANGES: ReadonlyArray<readonly [number, number]> = [
  [0x200b, 0x200f],
  [0x202a, 0x202e],
  [0x2060, 0x2064],
  [0x2066, 0x2069],
  [0xfeff, 0xfeff],
  [0xe0000, 0xe007f],
  [0xfe00, 0xfe0f],
  [0xe0100, 0xe01ef],
];

const CC_OR_CF = /^[\p{Cc}\p{Cf}]$/u;

export function isHidden(cp: number): boolean {
  if (cp === 0x09 || cp === 0x0a) return false;
  if (FORBIDDEN_RANGES.some(([lo, hi]) => cp >= lo && cp <= hi)) return true;
  return CC_OR_CF.test(String.fromCodePoint(cp));
}

export type UnicodeMode = 'ascii' | 'prose';

export interface UnicodeIssue {
  line: number;
  column: number;
  codePoint: string;
  reason: 'hidden' | 'non-ascii';
}

const hex = (cp: number) => `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`;

/** Checks text. In prose mode, fenced code blocks are still checked as ASCII-only. */
export function checkText(text: string, mode: UnicodeMode): UnicodeIssue[] {
  const issues: UnicodeIssue[] = [];
  let inFence = false;
  const lines = text.split('\n');
  lines.forEach((lineText, i) => {
    if (/^\s*(```|~~~)/.test(lineText)) inFence = !inFence;
    const ascii = mode === 'ascii' || inFence;
    let col = 0;
    for (const ch of lineText) {
      col++;
      const cp = ch.codePointAt(0) ?? 0;
      if (isHidden(cp)) {
        issues.push({ line: i + 1, column: col, codePoint: hex(cp), reason: 'hidden' });
      } else if (cp > 0x7e && (ascii || !PROSE_ALLOWLIST.has(ch))) {
        issues.push({ line: i + 1, column: col, codePoint: hex(cp), reason: 'non-ascii' });
      }
    }
  });
  return issues;
}

const CODE_EXT = /\.(ts|tsx|gts|gjs|js|mjs|cjs|hbs|json)$/;
const PROSE_EXT = /\.(md|ya?ml|txt)$/;

/** Mode for a file path, or null if the file type is not linted. */
export function modeFor(path: string): UnicodeMode | null {
  if (CODE_EXT.test(path)) return 'ascii';
  if (PROSE_EXT.test(path)) return 'prose';
  return null;
}
