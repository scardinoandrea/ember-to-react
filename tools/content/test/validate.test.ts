import { describe, expect, it } from 'vitest';
import { validatePage } from '../src/validate.ts';

const domains = new Set(['react.dev', 'guides.emberjs.com']);
const nav = new Set(['demo', 'other']);

function run(source: string) {
  const problems: string[] = [];
  validatePage('demo', source, domains, nav, problems);
  return problems;
}

const fm = (extra = '') =>
  `---\nid: demo\ntitle: "Demo"\nsummary: "A demo page."\nkind: concept\nmatch: direct\nstatus: stub\n${extra}---\n`;

describe('page validation', () => {
  it('accepts a frontmatter-only stub', () => {
    expect(run(fm())).toEqual([]);
  });
  it('rejects unknown frontmatter keys (.strict)', () => {
    expect(run(fm('extra: 1\n')).join()).toContain('Unrecognized key');
  });
  it('rejects a summary over 25 words', () => {
    const long = Array.from({ length: 26 }, () => 'word').join(' ');
    expect(run(fm().replace('A demo page.', long)).join()).toContain('25 words');
  });
  it('requires match for concept pages', () => {
    expect(run(fm().replace('match: direct\n', '')).join()).toContain('match is required');
  });
  it('rejects raw HTML, images, unknown directives and foreign links', () => {
    const body = [
      '<div>x</div>',
      '',
      '![a](https://react.dev/a.png)',
      '',
      '::coming-soon',
      '',
      '[x](https://evil.invalid/)',
      '',
      '[y](http://react.dev/)',
    ].join('\n');
    const out = run(fm().replace('status: stub', 'status: published') + body).join('\n');
    expect(out).toContain('raw HTML');
    expect(out).toContain('images are not allowed');
    expect(out).toContain('unknown directive ::coming-soon');
    expect(out).toContain('domain not on link-allowlist: evil.invalid');
    expect(out).toContain('only https: and doc: links');
  });
  it('requires explicit heading ids and reserves template anchors', () => {
    const out = run(fm() + '## No id\n\n## Gotchas {#gotchas}\n').join('\n');
    expect(out).toContain('needs an explicit {#id}');
    expect(out).toContain('reserved');
  });
  it('requires :::no-1to1 first on partial pages', () => {
    const page = fm()
      .replace('match: direct', 'match: partial')
      .replace('status: stub', 'status: published');
    expect(run(page + '## Code {#code}\n').join()).toContain('must open with :::no-1to1');
  });
  it('rejects doc links to unknown pages', () => {
    expect(
      run(fm().replace('status: stub', 'status: published') + '[x](doc:nope#a)\n').join(),
    ).toContain('unknown page "nope"');
  });
});
