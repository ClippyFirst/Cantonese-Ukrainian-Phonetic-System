import { test, expect } from '@playwright/test';

test('separate Cantonese page converts text through Jyutping, IPA and Ukrainian', async ({ page }) => {
  await page.goto('/cantonese.html');
  await expect(page).toHaveTitle('Кантонська → IPA → українська');
  const input = page.getByRole('textbox', { name: 'Введіть текст гонконгською кантонською' });
  await input.fill('咁啱老世要求佢等陣要開會。');
  await page.getByRole('button', { name: 'Перетворити' }).click();
  await expect(page.locator('#cantonese-results')).toBeVisible();
  await expect(page.locator('#cantonese-jyutping')).toContainText('gam3');
  await expect(page.locator('#cantonese-ipa')).not.toHaveText('');
  await expect(page.locator('#cantonese-ukrainian')).not.toHaveText('');
  await expect(page.locator('#cantonese-policy')).toContainText('Основне читання ToJyutping');
  await expect(page.locator('#cantonese-policy')).toContainText('не визначає лексичні межі слів');
  await expect(page.locator('#cantonese-token-rows tr')).toHaveCount(Array.from('咁啱老世要求佢等陣要開會。').length);
});

test('Cantonese page preserves punctuation and can clear input', async ({ page }) => {
  await page.goto('/cantonese.html');
  const input = page.getByRole('textbox', { name: 'Введіть текст гонконгською кантонською' });
  await input.fill('香港人講廣東話。');
  await page.getByRole('button', { name: 'Перетворити' }).click();
  await expect(page.locator('#cantonese-jyutping')).toContainText('。');
  await page.getByRole('button', { name: 'Очистити' }).click();
  await expect(input).toHaveValue('');
  await expect(page.locator('#cantonese-results')).toBeHidden();
});

test('Cantonese page has no horizontal overflow at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/cantonese.html');
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(320);
});


test('root homepage is the Cantonese converter, not the inherited Mandarin page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Кантонська → IPA → українська');
  await expect(page.getByRole('textbox', { name: 'Введіть текст гонконгською кантонською' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Кантонська вимова, через IPA.' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Мандаринська' })).toHaveAttribute('href', './mandarin.html');
  await expect(page.getByRole('link', { name: 'Методика' })).toHaveAttribute('href', './cantonese-methodology.html');
  await expect(page.getByRole('link', { name: 'Кантонська' })).toHaveAttribute('href', './index.html');
});

test('legacy Mandarin converter is explicitly named and separate', async ({ page }) => {
  await page.goto('/mandarin.html');
  await expect(page).toHaveTitle('Мандаринська → українська');
  await expect(page.getByRole('textbox', { name: 'Введіть текст путунхуа' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Кантонська' })).toHaveAttribute('href', './index.html');
});
