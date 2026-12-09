import { test as base, expect, type Page } from '@playwright/test';
import { serveDist, SITE, type Served } from './serve';

export interface Watch {
  served: Served;
  csp: string[];
  errors: string[];
}

/** Every test gets dist served at the production URL plus CSP and console-error listeners. */
export const test = base.extend<{ watch: Watch }>({
  watch: [
    async ({ context, page }, provide) => {
      const served = await serveDist(context);
      const watch: Watch = { served, csp: [], errors: [] };
      await page.exposeFunction('__e2rCsp', (v: string) => watch.csp.push(v));
      await page.addInitScript(() => {
        document.addEventListener('securitypolicyviolation', (e) => {
          (window as unknown as { __e2rCsp: (v: string) => void }).__e2rCsp(
            `${e.violatedDirective} ${e.blockedURI}`,
          );
        });
      });
      page.on('pageerror', (e) => watch.errors.push(`${e.message}\n${e.stack ?? ''}`));
      page.on('console', (m) => {
        if (m.type() === 'error' && !m.text().includes('status of 404'))
          watch.errors.push(m.text());
      });
      await provide(watch);
    },
    { auto: true },
  ],
});

export { expect, SITE };

export async function setTheme(page: Page, theme: 'paper' | 'rock') {
  await page.addInitScript((t) => localStorage.setItem('e2r:theme', t), theme);
}

/** Waits until React has hydrated (the root has its event handlers). */
export async function hydrated(page: Page) {
  await page.locator('html[data-ready]').waitFor({ state: 'attached' });
}
