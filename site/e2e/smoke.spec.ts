import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, hydrated, SITE, test } from './fixtures';
import { ROUTES } from './routes';

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');

test.describe('static output', () => {
  test('every route is prerendered with the CSP as the first <head> child', () => {
    for (const r of [...ROUTES, '404']) {
      const file = r === '404' ? path.join(DIST, '404.html') : path.join(DIST, r, 'index.html');
      const html = readFileSync(file, 'utf8');
      const head = /<head>\s*(<[^>]+>)/.exec(html)?.[1] ?? '';
      expect(head, r).toContain('http-equiv="Content-Security-Policy"');
      expect(html, r).not.toMatch(/<script(?![^>]*\bsrc=)[^>]*>/);
      expect(html, r).not.toMatch(/\sstyle="/);
      expect(html, r).toContain('<h1');
    }
  });
});

test('home loads, hydrates, no CSP violations or foreign requests @smoke', async ({
  page,
  watch,
}) => {
  await page.goto(SITE);
  await hydrated(page);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('by mapping it to');
  await page.getByRole('link', { name: 'Start here' }).first().click();
  await expect(page).toHaveURL(`${SITE}docs/mental-model/`);
  await expect(page.locator('#main')).toBeFocused();
  expect(watch.csp).toEqual([]);
  expect(watch.errors).toEqual([]);
  expect(watch.served.foreign).toEqual([]);
});

test('every route loads without CSP violations, errors or foreign requests', async ({
  page,
  watch,
}) => {
  test.setTimeout(180_000);
  for (const r of ROUTES) {
    await page.goto(SITE + r);
    await hydrated(page);
  }
  expect(watch.csp).toEqual([]);
  expect(watch.errors).toEqual([]);
  expect(watch.served.foreign).toEqual([]);
});

test('footer has its lines in order @smoke', async ({ page, watch }) => {
  await page.goto(`${SITE}docs/queries/`);
  const lines = page.locator('.site-footer .f-line');
  await expect(lines).toHaveText([
    'ember-to-react',
    'About & privacy',
    'Found a mistake? Let me know!',
    'Made with love by Andrea 🌻',
    '',
  ]);
  await expect(page.getByRole('link', { name: 'Source on GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/scardinoandrea/ember-to-react',
  );
  const href = await page.getByRole('link', { name: 'Let me know!' }).getAttribute('href');
  expect(href).toContain('page=queries');
  expect(watch.csp).toEqual([]);
});

test('deep link /docs/queries/#mapping focuses the heading', async ({ page }) => {
  await page.goto(`${SITE}docs/queries/#mapping`);
  await hydrated(page);
  await expect(page.locator('#mapping')).toBeFocused();
  await expect(page.locator('#mapping')).toHaveClass(/arrived/);
});

test('theme defaults to paper when storage is blocked @smoke', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('blocked', 'SecurityError');
      },
    });
  });
  await page.goto(SITE);
  await hydrated(page);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'paper');
  await page.getByRole('button', { name: /Theme: Paper/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'rock');
});

test('theme toggle persists only the allowlisted key', async ({ page }) => {
  await page.goto(SITE);
  await hydrated(page);
  await page.getByRole('button', { name: /Theme: Paper/ }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'rock');
  const keys = await page.evaluate(() => Object.keys(localStorage));
  expect(keys.every((k) => ['e2r:theme', 'e2r:ember-syntax'].includes(k))).toBe(true);
});

test('easter egg: 5 clicks open it, Esc is ignored, ✕ closes it @smoke', async ({ page }) => {
  await page.goto(SITE);
  await hydrated(page);
  const toggle = page.locator('.theme-toggle');
  for (let i = 0; i < 5; i++) await toggle.click();
  const dialog = page.locator('dialog.rps');
  await expect(dialog).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'paper');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeVisible();
  await page.getByRole('button', { name: 'Rock', exact: true }).click();
  await expect(page.locator('.rps-result')).not.toBeEmpty();
  await page.getByRole('button', { name: 'Close game' }).click();
  await expect(dialog).toBeHidden();
  await expect(toggle).toBeFocused();
});

for (const term of ['@tracked', 'tracked', 'useState']) {
  test(`search "${term}" has tracked-to-usestate in the top 3`, async ({ page }) => {
    await page.goto(SITE);
    await hydrated(page);
    await page.keyboard.press('/');
    const input = page.getByRole('combobox', { name: 'Search docs' });
    await expect(input).toBeFocused();
    await input.fill(term);
    const options = page.getByRole('option');
    await expect(options.first()).toBeVisible();
    const titles = await options.locator('.sr-title').allInnerTexts();
    expect(titles.slice(0, 3).some((t) => t.includes('@tracked and getters'))).toBe(true);
  });
}

test('copy writes the build-time string, sanitised', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'clipboard permissions are Chromium-only');
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: SITE });
  await page.goto(`${SITE}docs/tracked-to-usestate/`);
  await hydrated(page);
  await page.locator('.codewin.react').first().getByRole('button', { name: 'Copy' }).click();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  expect(text).toContain('useState');
  expect(text).not.toMatch(/[\u200B-\u200F\u202A-\u202E\u2060-\u2064\uFEFF]/);
});

test('404 shows the page, prefill is text only and capped', async ({ page }) => {
  const long = 'a'.repeat(150);
  const res = await page.goto(`${SITE}${long}<script>/`);
  expect(res?.status()).toBe(404);
  await hydrated(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'This page moved or never existed.',
  );
  const value = await page.locator('#nf-q').inputValue();
  expect(value.length).toBeLessThanOrEqual(100);
  expect(value).toMatch(/^[a-z0-9-]*$/);
});

test('below 600 px the main nav folds into the Sections menu @smoke', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto(`${SITE}docs/queries/`);
  await hydrated(page);
  await expect(page.locator('.mainnav')).toBeHidden();
  await page.getByRole('button', { name: 'Sections menu' }).click();
  const drawer = page.locator('dialog.drawer');
  await expect(drawer.getByRole('link', { name: 'Translator' })).toBeVisible();
  const scroll = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(scroll).toBeLessThanOrEqual(0);
});
