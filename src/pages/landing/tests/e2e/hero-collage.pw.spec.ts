import { test, expect } from '@playwright/test';

test.describe('hero collage', () => {
  test('places the collage between the main content and highlights on narrow screens', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const header = await page.getByTestId('header').boundingBox();
    const hero = await page.getByTestId('hero-content').boundingBox();
    const collage = await page.getByTestId('hero-collage').boundingBox();
    const facts = await page.getByTestId('highlights-panel').boundingBox();

    if (!header || !hero || !collage || !facts) {
      throw new Error('Hero layout is not visible');
    }

    expect(hero.y - (header.y + header.height)).toBeLessThanOrEqual(64);
    expect(collage.y).toBeGreaterThanOrEqual(hero.y + hero.height - 1);
    expect(collage.y - (hero.y + hero.height)).toBeLessThanOrEqual(32);
    expect(facts.y).toBeGreaterThanOrEqual(collage.y + collage.height - 1);
    expect(collage.x).toBeGreaterThanOrEqual(0);
    expect(collage.x + collage.width).toBeLessThanOrEqual(375);
  });

  test('keeps desktop highlights beside the hero and photos below both', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const hero = await page.getByTestId('hero-content').boundingBox();
    const collage = await page.getByTestId('hero-collage').boundingBox();
    const facts = await page.getByTestId('highlights-panel').boundingBox();

    if (!hero || !collage || !facts) {
      throw new Error('Hero layout is not visible');
    }

    expect(facts.x).toBeGreaterThanOrEqual(hero.x + hero.width - 1);
    expect(collage.y).toBeGreaterThanOrEqual(
      Math.max(hero.y + hero.height, facts.y + facts.height) - 1,
    );
    expect(Math.abs(collage.width - (facts.x + facts.width - hero.x))).toBeLessThanOrEqual(1);
  });

  test('loads and opens every collage photograph', async ({ page }) => {
    await page.goto('/');
    const photos = page.getByTestId('hero-collage').getByRole('button');
    await expect(photos).toHaveCount(3);

    for (const photo of await photos.all()) {
      await photo.scrollIntoViewIfNeeded();
      await expect
        .poll(() => photo.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);
      await photo.click();
      const dialog = page.getByRole('dialog');
      const image = dialog.getByTestId('photo-preview-image');
      await expect(dialog).toBeVisible();
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);
      await dialog.getByRole('button', { name: 'Закрыть' }).click();
      await expect(dialog).not.toBeVisible();
    }
  });
});
