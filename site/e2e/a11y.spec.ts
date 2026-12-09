import AxeBuilder from '@axe-core/playwright';
import { expect, hydrated, SITE, setTheme, test } from './fixtures';
import { ROUTES } from './routes';

for (const theme of ['paper', 'rock'] as const) {
  test(`axe: 0 violations on every route (${theme})`, async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium');
    test.setTimeout(600_000);
    await setTheme(page, theme);
    const failures: string[] = [];
    for (const r of [...ROUTES, 'not-a-page/']) {
      await page.goto(SITE + r);
      await hydrated(page);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      for (const v of result.violations) {
        failures.push(
          `/${r} ${v.id}: ${v.nodes
            .map((n) => n.target.join(' '))
            .slice(0, 3)
            .join(', ')}`,
        );
      }
    }
    expect(failures).toEqual([]);
  });
}
