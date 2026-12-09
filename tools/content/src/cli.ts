import { runPluginLock } from './plugin-lock.ts';
import { runUnicodeLint } from './unicode-lint.ts';
import { runValidate } from './validate.ts';

const commands: Record<string, () => number> = {
  validate: runValidate,
  'unicode-lint': runUnicodeLint,
  'plugin-lock': runPluginLock,
  budget: () => {
    // Phase 1 implements the byte budgets of architecture §3.10 against dist/.
    console.log('budget: SKIPPED - nothing to measure until the site build exists (Phase 1)');
    return 0;
  },
};

const name = process.argv[2] ?? '';
const command = commands[name];
if (!command) {
  console.error(`usage: cli.ts <${Object.keys(commands).join('|')}>`);
  process.exit(2);
}
process.exit(command());
