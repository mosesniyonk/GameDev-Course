/*
  Smoke test: every zero-install project loads without console errors and
  actually draws something onto its canvas within a second.
*/
import { test, expect } from '@playwright/test';

const projects = ['00-starter', '01-breakout', '02-topdown-collect', '03-endless-runner'];

for (const name of projects) {
  test(`${name} loads and renders`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto(`/html5/${name}/`);
    const canvas = page.locator('canvas#game');
    await expect(canvas).toBeVisible();

    // Wait for a couple of frames, then check the canvas is not uniformly blank.
    await page.waitForTimeout(500);
    const distinctColors = await page.evaluate(() => {
      const c = document.getElementById('game');
      const data = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      const seen = new Set();
      for (let i = 0; i < data.length; i += 4 * 97) seen.add((data[i] << 16) | (data[i + 1] << 8) | data[i + 2] | (data[i + 3] << 24));
      return seen.size;
    });
    expect(distinctColors, 'canvas should contain more than one colour').toBeGreaterThan(1);

    // Poke the game so update() runs at least once with input.
    await page.keyboard.press('Space');
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(200);

    expect(errors, `console errors in ${name}`).toEqual([]);
  });
}

test('landing page links to every project', async ({ page }) => {
  await page.goto('/html5/');
  for (const name of projects) {
    await expect(page.locator(`a[href="${name}/"]`)).toBeVisible();
  }
});
