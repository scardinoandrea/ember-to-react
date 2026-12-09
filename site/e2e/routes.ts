import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const manifest = JSON.parse(
  readFileSync(
    path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/generated/manifest.json'),
    'utf8',
  ),
) as { routes: string[] };

export const ROUTES: string[] = manifest.routes;
