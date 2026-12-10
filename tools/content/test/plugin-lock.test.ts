import { describe, expect, it } from 'vitest';
import { PAYLOADS, runSelfTest } from '../src/plugin-lock.ts';

// Architecture §4.6 item 8: evidence for security review #2.
describe('plugin capability lock self-test', () => {
  const { baseline, cases } = runSelfTest();

  it('accepts the valid baseline plugin tree', () => {
    expect(baseline).toEqual([]);
  });

  it('covers every payload required by the architecture', () => {
    const required = [
      'hooks key in plugin.json',
      'mcpServers key in plugin.json',
      'shell injection !`id`',
      'executable fence ```!',
      '${CLAUDE_PLUGIN_ROOT} variable',
      '@../.env file reference',
      'U+E0041 tag character',
      'extra file in plugin/',
      'skill in plugin/skills/dist/',
      'skill in plugin/skills/node_modules/',
      'skill in plugin/skills/coverage/',
    ];
    for (const name of required) expect(Object.keys(PAYLOADS)).toContain(name);
  });

  for (const c of cases) {
    it(`rejects planted payload: ${c.name}`, () => {
      expect(c.failed).toBe(true);
    });
  }
});
