import { test, expect } from '@playwright/test';

test('Cantonese homepage controls, landmarks and dynamic results expose accessible names', async ({ page }) => {
  await page.goto('/');
  const audit = await page.evaluate(() => {
    const visible = (el) => !el.closest('[aria-hidden="true"]');
    const named = (el) => Boolean(el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.labels?.length || el.textContent?.trim() || el.getAttribute('title'));
    const controls = [...document.querySelectorAll('button, a[href], textarea, input:not([type="hidden"]), select')].filter(visible)
      .map((el) => ({ tag: el.tagName, id: el.id, text: el.textContent.trim(), named: named(el) }));
    const dangling = [...document.querySelectorAll('[aria-describedby], [aria-labelledby]')].flatMap((el) =>
      ['aria-describedby', 'aria-labelledby'].flatMap((attr) => (el.getAttribute(attr) || '').split(/\s+/u)
        .filter(Boolean).filter((id) => !document.getElementById(id)).map((id) => ({ attr, id }))));
    return {
      controls, dangling, mainCount: document.querySelectorAll('main').length,
      navLabel: document.querySelector('nav')?.getAttribute('aria-label'),
      footerLabel: document.querySelector('footer')?.getAttribute('aria-label'),
      liveRegions: [...document.querySelectorAll('[aria-live]')].map((el) => el.getAttribute('aria-live')),
      lang: document.documentElement.lang, h1Count: document.querySelectorAll('h1').length,
    };
  });
  expect( audit.controls.filter((x) => !x.named), JSON.stringify(audit.controls)).toEqual([]);
  expect(audit.dangling).toEqual([]);
  expect(audit.mainCount).toBe(1);
  expect(audit.navLabel).toBeTruthy();
  expect(audit.footerLabel).toBeTruthy();
  expect(audit.liveRegions).toContain('polite');
  expect(audit.lang).toBe('uk');
  expect(audit.h1Count).toBe(1);
});

test('keyboard users can enter Cantonese and activate the example', async ({ page }) => {
  await page.goto('/');
  const input = page.getByRole('textbox', { name: 'Введіть текст гонконгською кантонською' });
  await input.focus();
  await page.keyboard.type('香港人講廣東話');
  await expect(page.locator('#cantonese-results')).toBeHidden();
  await page.getByRole('button', { name: 'Перетворити текст' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#cantonese-results')).toBeVisible();
  await page.getByRole('button', { name: 'Очистити' }).focus();
  await page.keyboard.press('Enter');
  await expect(input).toHaveValue('');
  await page.getByRole('button', { name: 'Спробувати приклад' }).focus();
  await page.keyboard.press('Enter');
  await expect(input).not.toHaveValue('');
  await expect(page.locator('#cantonese-results')).toBeVisible();
});

test('large text resize retains access to Cantonese controls and results without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 900 });
  await page.goto('/');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await expect(page.getByRole('textbox', { name: 'Введіть текст гонконгською кантонською' })).toBeVisible();
  await page.getByRole('button', { name: 'Спробувати приклад' }).click();
  await expect(page.locator('#cantonese-ipa')).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth, body: document.body.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);
});
