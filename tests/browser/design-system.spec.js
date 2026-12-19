import { test, expect } from '@playwright/test';

function parseHex(value) {
  const hex = value.trim().replace(/^#/, '');
  const expanded = hex.length === 3 ? [...hex].map((part) => part + part).join('') : hex;
  if (!/^[0-9a-f]{6}$/iu.test(expanded)) throw new Error(`Expected a hex color, received ${value}`);
  return [0, 2, 4].map((offset) => Number.parseInt(expanded.slice(offset, offset + 2), 16) / 255);
}

function luminance(hex) {
  const channels = parseHex(hex).map((channel) => (
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  ));
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(first, second) {
  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test('redesign color tokens preserve WCAG AA contrast for core text and action pairs', async ({ page }) => {
  await page.goto('/');
  const tokens = await page.evaluate(() => {
    const styles = getComputedStyle(document.documentElement);
    return Object.fromEntries(
      ['--ink', '--muted', '--paper', '--accent', '--jade', '--warning', '--warning-soft']
        .map((name) => [name, styles.getPropertyValue(name).trim()]),
    );
  });

  const pairs = [
    ['primary text on page', tokens['--ink'], tokens['--paper']],
    ['secondary text on page', tokens['--muted'], tokens['--paper']],
    ['accent label on page', tokens['--accent'], tokens['--paper']],
    ['white text on primary action', '#ffffff', tokens['--jade']],
    ['warning text on warning surface', tokens['--warning'], tokens['--warning-soft']],
  ];

  for (const [label, foreground, background] of pairs) {
    const ratio = contrastRatio(foreground, background);
    expect(ratio, `${label} contrast ratio was ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5);
  }

  const primaryButton = page.getByRole('button', { name: 'Перетворити текст' });
  await expect(primaryButton).toHaveCSS('background-color', 'rgb(23, 100, 84)');
  await expect(primaryButton).toHaveCSS('color', 'rgb(255, 255, 255)');
});

test('Cantonese result panels remain readable and fit supported mobile widths', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Спробувати приклад' }).click();
  const cards = page.locator('.cantonese-results > .result-card');
  await expect(cards).toHaveCount(3);
  for (const width of [320, 360, 390, 430, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(cards).toHaveCount(3);
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    expect(dimensions.document, `document overflows at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.body, `body overflows at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test('shared redesign tokens load on the methodology page without changing its content contract', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/cantonese-methodology.html');
  await expect(page.getByRole('link', { name: /мандаринська/iu })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: /Від Jyutping/u })).toBeVisible();

  const styles = await page.evaluate(() => ({
    accent: getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(),
    jade: getComputedStyle(document.documentElement).getPropertyValue('--jade').trim(),
    paper: getComputedStyle(document.documentElement).getPropertyValue('--paper').trim(),
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(styles.accent).toBe('#b94735');
  expect(styles.jade).toBe('#176454');
  expect(styles.paper).toBe('#f2f0e8');
  expect(styles.document).toBeLessThanOrEqual(styles.viewport);
});


test('the converter uses a restrained workbench layout rather than decorative landing-page patterns', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-art')).toHaveCount(0);
  const visual = await page.evaluate(() => {
    const hero = getComputedStyle(document.querySelector('.hero h1'));
    const workspace = getComputedStyle(document.querySelector('.workspace'));
    const button = getComputedStyle(document.querySelector('.button-primary'));
    return { heroFontSize: Number.parseFloat(hero.fontSize), workspaceRadius: Number.parseFloat(workspace.borderRadius), workspaceShadow: workspace.boxShadow, buttonRadius: Number.parseFloat(button.borderRadius), resultCards: [...document.querySelectorAll('.result-card')].map((node) => { const style = getComputedStyle(node); return { shadow: style.boxShadow, radius: style.borderRadius }; }) };
  });
  expect(visual.heroFontSize).toBeLessThanOrEqual(72);
  expect(visual.workspaceRadius).toBeLessThanOrEqual(8);
  expect(visual.workspaceShadow).toBe('none');
  expect(visual.buttonRadius).toBeLessThanOrEqual(6);
  expect(visual.resultCards.every((card) => card.shadow === 'none' && card.radius === '0px')).toBe(true);
});


test('mobile footer links and character count do not leave orphan separators or wrap metadata', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/');
  await expect(page.locator('.character-count')).toHaveCSS('white-space', 'nowrap');
  const footerLinks = page.locator('.site-footer > div:last-child');
  await expect(footerLinks).toHaveCSS('display', 'flex');
  await expect(footerLinks).toHaveText(/Репозиторій і дослідженняЛіцензії та атрибуція/u);
  await expect(footerLinks).not.toContainText('·');
  await page.goto('/cantonese-methodology.html');
  await expect(page.locator('.site-footer > div:last-child')).not.toContainText('·');
});
