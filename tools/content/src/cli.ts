import { runVerifyDeployed } from './verify-deployed.ts';
import { runBudget } from './budget.ts';
import { runBuild } from './build.ts';
import { runGoldenEvals, runGoldenReview } from './golden.ts';
import { runPluginLock } from './plugin-lock.ts';
import { runUnicodeLint } from './unicode-lint.ts';
import { runValidate } from './validate.ts';

const commands: Record<string, () => number | Promise<number>> = {
  build: runBuild,
  validate: runValidate,
  'unicode-lint': runUnicodeLint,
  'plugin-lock': runPluginLock,
  budget: runBudget,
  'verify-deployed': runVerifyDeployed,
  'golden-evals': runGoldenEvals,
  'golden-review': runGoldenReview,
};

const name = process.argv[2] ?? '';
const command = commands[name];
if (!command) {
  console.error(`usage: cli.ts <${Object.keys(commands).join('|')}>`);
  process.exit(2);
}
process.exit(await command());
