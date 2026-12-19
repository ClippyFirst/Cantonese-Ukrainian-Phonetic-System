import { test, expect } from '@playwright/test';

test('separate Cantonese page converts text through Jyutping, IPA and Ukrainian', async ({ page }) => {
  await page.goto('/cantonese.html');
  await expect(page).toHaveTitle('Гонконгська кантонська → Jyutping → IPA → українська');
  const input = page.getByRole('textbox', { name: 'Введіть текст гонконгською кантонською' });
  await input.fill('咁啱老世要求佢等陣要開會。');
  await page.getByRole('button', { name: 'Перетворити текст' }).click();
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
  await page.getByRole('button', { name: 'Перетворити текст' }).click();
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
  await expect(page).toHaveTitle('Гонконгська кантонська → Jyutping → IPA → українська');
  await expect(page.getByRole('textbox', { name: 'Введіть текст гонконгською кантонською' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Кантонська вимова — українською.' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Мандаринська' })).toHaveCount(0);
  await expect(page.locator('.site-nav').getByRole('link', { name: 'Як це працює', exact: true })).toHaveAttribute('href', './cantonese-methodology.html');
  await expect(page.getByRole('link', { name: 'Посібник', exact: true })).toHaveAttribute('href', './cantonese-guide.html');
  await expect(page.getByRole('link', { name: 'Конвертер', exact: true })).toHaveAttribute('href', './index.html');
});



test('the public user guide is reachable from the converter and explains the output layers', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Посібник', exact: true }).click();
  await expect(page).toHaveURL(/cantonese-guide\.html$/u);
  await expect(page).toHaveTitle('Посібник користувача — Кантонська / українська');
  await expect(page.getByRole('heading', { name: 'Що означає кожен результат' })).toBeVisible();
  await expect(page.getByText(/не перекладає значення речення/u)).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Текст залишається у браузері' })).toBeVisible();
});


test('the public guide remains readable on a narrow mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/cantonese-guide.html');
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  await expect(page.getByRole('heading', { name: 'Від тексту до результату' })).toBeVisible();
});
