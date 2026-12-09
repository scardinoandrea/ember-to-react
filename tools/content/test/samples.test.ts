import { mkdirSync, mkdtempSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { effectBodies, resolveSamplePath } from '../src/samples.ts';

// Security review L-01: pair paths must stay inside samples/<side>/src/.
describe('code-pair path containment', () => {
  const root = mkdtempSync(join(tmpdir(), 'e2r-samples-'));
  const base = join(root, 'src');
  mkdirSync(join(base, 'page'), { recursive: true });
  writeFileSync(join(base, 'page/counter.gts'), 'x');
  writeFileSync(join(root, 'secret.ts'), 'x');
  symlinkSync(join(root, 'secret.ts'), join(base, 'page/link.ts'));

  it('accepts a contained file', () => {
    expect(resolveSamplePath('ember', 'page/counter.gts', base).error).toBeUndefined();
  });
  it.each([
    ['../secret.ts', '".." not allowed'],
    ['/etc/passwd.ts', 'absolute path'],
    ['page/link.ts', 'symlink'],
    ['page/counter.md', 'extension not allowed'],
    ['page/missing.gts', 'file not found'],
  ])('rejects %s', (rel, message) => {
    expect(resolveSamplePath('ember', rel, base).error).toContain(message);
  });
  it('rejects .gts on the React side', () => {
    expect(resolveSamplePath('react', 'page/counter.gts', base).error).toContain('extension');
  });
});

describe('fetch inside useEffect detection', () => {
  it('finds fetch in an effect body', () => {
    const src = 'useEffect(() => { fetch(url).then((r) => r.json()); }, [url]);';
    expect(effectBodies(src).some((b) => b.includes('fetch('))).toBe(true);
  });
  it('ignores fetch outside effects', () => {
    expect(effectBodies('const q = () => fetch(url); useEffect(() => {}, []);')[0]).not.toContain(
      'fetch(',
    );
  });
});
