import { describe, expect, it } from 'vitest';
import { checkText } from '../src/unicode.ts';

const cp = (n: number) => String.fromCodePoint(n);

describe('unicode policy', () => {
  it.each([0xe0041, 0x202e, 0x200b, 0xfeff, 0x2066, 0xfe0f, 0x00ad, 0x0007])(
    'rejects hidden U+%s',
    (n) => {
      expect(checkText(`a${cp(n)}b`, 'prose').map((i) => i.reason)).toEqual(['hidden']);
    },
  );

  it('keeps tab and newline', () => {
    expect(checkText('a\tb\nc', 'ascii')).toEqual([]);
  });

  it('allows the prose allowlist in prose and rejects it in code', () => {
    expect(checkText('a → b … c ≈ d', 'prose')).toEqual([]);
    expect(checkText('a → b', 'ascii')).toHaveLength(1);
  });

  it('rejects other non-ASCII prose characters', () => {
    expect(checkText('café §', 'prose')).toHaveLength(2);
  });

  it('treats fenced code inside prose as ASCII-only', () => {
    expect(checkText('text →\n```sh\necho →\n```\n', 'prose')).toHaveLength(1);
  });
});
