import { mkdir } from 'node:fs/promises';
import { test, expect } from '@playwright/test';

const outputDirectory = 'artifacts/visual-qa';
const viewports = [
  { label: '320', width: 320, height: 844 },
  { label: '360', width: 360, height: 844 },
  { label: '390', width: 390, height: 844 },
  { label: '430', width: 430, height: 932 },
  { label: 'desktop-1280', width: 1280, height: 900 },
];

test('capture reviewable screenshots of the Cantonese-first interface at mobile and desktop widths', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', 'Capture one canonical set, not duplicate screenshots per browser project.');
  await mkdir(outputDirectory, { recursive: true });

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Кантонська вимова/u })).toBeVisible();
    await page.screenshot({ path: `${outputDirectory}/cantonese-empty-${viewport.label}.png`, fullPage: true, animations: 'disabled' });

    await page.getByRole('button', { name: 'Приклад' }).click();
    await expect(page.locator('#cantonese-results')).toBeVisible();
    await page.screenshot({ path: `${outputDirectory}/cantonese-results-${viewport.label}.png`, fullPage: true, animations: 'disabled' });

    await page.goto('/cantonese-methodology.html');
    await expect(page.getByRole('heading', { name: /Від Jyutping/u })).toBeVisible();
    await page.screenshot({ path: `${outputDirectory}/cantonese-methodology-${viewport.label}.png`, fullPage: true, animations: 'disabled' });
  }
});

test('keyboard navigation reaches Cantonese input and conversion controls', async ({ page }) => {
  await page.goto('/');
  const input = page.getByRole('textbox', { name: 'Введіть текст гонконгською кантонською' });
  await input.focus();
  await page.keyboard.type('香港人講廣東話');
  await expect(page.locator('#cantonese-results')).toBeVisible();
  for (const selector of ['#cantonese-input', '#cantonese-convert', '#cantonese-example', '#cantonese-clear']) {
    const control = page.locator(selector);
    await control.focus();
    await expect(control).toBeFocused();
  }
});

test('Cantonese copy actions write the corresponding visible result', async ({ page }) => {
  await page.addInitScript(() => {
    window.__clipboardWrites = [];
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async (value) => { window.__clipboardWrites.push(value); } },
    });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Приклад' }).click();
  for (const selector of ['#cantonese-jyutping', '#cantonese-ipa', '#cantonese-ukrainian']) {
    const expected = await page.locator(selector).textContent();
    await page.locator(`[data-cantonese-copy="${selector}"]`).click();
    await expect.poll(() => page.evaluate(() => window.__clipboardWrites.at(-1))).toBe(expected);
  }
  expect(await page.evaluate(() => window.__clipboardWrites)).toHaveLength(3);
});

test('legacy Mandarin tone controls remain functional on the preserved route', async ({ page }) => {
  await page.goto('/mandarin.html');
  await page.locator('#source-input').fill('你好，中国！');
  const before = await page.locator('#result-pinyin').textContent();
  await page.locator('label.switch-row:has(#show-pinyin-tones)').click();
  await expect(page.locator('#result-pinyin')).not.toHaveText(before ?? '');
});

test('legacy Mandarin speech control remains functional on its preserved route', async ({ page }) => {
  await page.addInitScript(() => {
    class MockUtterance { constructor(text) { this.text = text; } }
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { configurable: true, value: MockUtterance });
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        getVoices: () => [{ lang: 'zh-CN' }], cancel: () => {}, addEventListener: () => {}, removeEventListener: () => {},
        speak: (utterance) => { window.__spokenText = utterance.text; queueMicrotask(() => utterance.onstart?.()); },
      },
    });
  });
  await page.goto('/mandarin.html');
  await page.getByRole('button', { name: 'Приклад' }).click();
  await page.locator('#speak-button').click();
  await expect(page.locator('#speak-button')).toHaveText('Зупинити');
  await expect.poll(() => page.evaluate(() => window.__spokenText)).toBe('你好，世界！');
});

test('long mixed-script Cantonese input remains visible without horizontal overflow or uncaught page errors', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  for (const width of [320, 360, 390, 430, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.locator('#cantonese-input').fill(('香港人講廣東話。 Jyutping / IPA: tɕʰ / Україна 🙂\\n').repeat(8));
    await expect(page.locator('#cantonese-results')).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);
    await expect(page.locator('#cantonese-ipa')).toBeVisible();
  }
  expect(pageErrors).toEqual([]);
});
