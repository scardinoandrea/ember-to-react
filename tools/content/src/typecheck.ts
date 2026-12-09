// Runs `typecheck` in every workspace package. `pnpm typecheck --filter <pkg>` appends
// `--filter <pkg>` to the script's own arguments, so forward it to `pnpm -r` here.
import { spawnSync } from 'node:child_process';

const PACKAGE_PATTERN = /^[a-z0-9@/._*!{}-]+$/;

const filters: string[] = [];
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  const arg = args[i] ?? '';
  const value = arg === '--filter' ? args[++i] : arg.startsWith('--filter=') ? arg.slice(9) : null;
  if (value === null || value === undefined || !PACKAGE_PATTERN.test(value)) {
    console.error(`typecheck: unsupported argument: ${arg}`);
    process.exit(2);
  }
  filters.push('--filter', value);
}

const result = spawnSync('pnpm', ['-r', ...filters, 'run', 'typecheck'], { stdio: 'inherit' });
process.exit(result.status ?? 1);
