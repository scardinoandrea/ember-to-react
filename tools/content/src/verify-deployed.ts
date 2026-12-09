// verify-deployed (architecture 5.2): every docs-index URL on the live site answers 200 and contains id="<anchor>";
// the deployed build-sha meta equals GITHUB_SHA when set. Retries 10x / 30 s for CDN lag.
// `--dist` checks site/dist instead of the network (used by e2e/CI build job and locally).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DOCS_BASE, repoRoot } from './paths.ts';

const TRIES = 10;
const WAIT_MS = 30_000;

export function indexUrls(): string[] {
  const md = readFileSync(join(repoRoot, 'site/src/generated/docs-index.md'), 'utf8');
  return [...md.matchAll(/^\| (https:\/\/\S+) \|/gm)].map((m) => m[1] as string);
}

type Fetcher = (path: string) => Promise<{ status: number; body: string }>;

const network: Fetcher = async (path) => {
  const res = await fetch(`${DOCS_BASE}${path}`, { redirect: 'error', cache: 'no-store' });
  return { status: res.status, body: await res.text() };
};

const local: Fetcher = async (path) => {
  try {
    return {
      status: 200,
      body: readFileSync(join(repoRoot, 'site/dist', path, 'index.html'), 'utf8'),
    };
  } catch {
    return { status: 404, body: '' };
  }
};

async function checkOnce(fetcher: Fetcher, expectSha: string | undefined): Promise<string[]> {
  const problems: string[] = [];
  const byPage = new Map<string, Set<string>>();
  for (const url of indexUrls()) {
    if (!url.startsWith(DOCS_BASE)) {
      problems.push(`outside base: ${url}`);
      continue;
    }
    const [path = '', hash] = url.slice(DOCS_BASE.length).split('#');
    const set = byPage.get(path) ?? new Set<string>();
    if (hash) set.add(hash);
    byPage.set(path, set);
  }
  for (const [path, anchors] of byPage) {
    const { status, body } = await fetcher(path);
    if (status !== 200) {
      problems.push(`${path}: HTTP ${status}`);
      continue;
    }
    for (const a of anchors)
      if (!body.includes(`id="${a}"`)) problems.push(`${path}#${a}: id missing`);
    if (expectSha) {
      const sha = /<meta name="build-sha" content="([a-z0-9]+)"/i.exec(body)?.[1];
      if (sha !== expectSha)
        problems.push(`${path}: build-sha ${sha ?? 'missing'} != ${expectSha}`);
    }
  }
  return problems;
}

export async function runVerifyDeployed(): Promise<number> {
  const useDist = process.argv.includes('--dist');
  const sha = useDist ? undefined : process.env.GITHUB_SHA;
  const tries = useDist ? 1 : TRIES;
  for (let i = 1; i <= tries; i++) {
    const problems = await checkOnce(useDist ? local : network, sha);
    if (problems.length === 0) {
      console.log(
        `verify-deployed: OK, ${indexUrls().length} URLs (${useDist ? 'site/dist' : DOCS_BASE})`,
      );
      return 0;
    }
    console.error(
      `verify-deployed: attempt ${i}/${tries} failed:\n  ${problems.slice(0, 20).join('\n  ')}`,
    );
    if (i < tries) await new Promise((r) => setTimeout(r, WAIT_MS));
  }
  return 1;
}
