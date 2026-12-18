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
