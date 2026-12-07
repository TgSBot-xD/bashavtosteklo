import { test, expect } from '@playwright/test';

const EXAMPLES_DATA = [
  { id: 1, title: 'Замена лобового стекла' },
  { id: 2, title: 'Ремонт сколов' },
  { id: 3, title: 'Тонировка' },
  { id: 4, title: 'Бронирование кузова и фар' },
];

test.describe('examples work block', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
  });

  test('should display correct image when clicking on example buttons', async ({ page }) => {
    for (const { id } of EXAMPLES_DATA) {
      const examplesImage = page.getByTestId(`examples-image-${id}`);
      const examplesTriggerButton = page.getByTestId(`examples-trigger-${id}`);

      await examplesTriggerButton.click();
      await expect(examplesImage).toBeVisible();
    }
  });

  test('should highlight active example button', async ({ page }) => {
    for (const { id } of EXAMPLES_DATA) {
      const examplesTriggerButton = page.getByTestId(`examples-trigger-${id}`);

      await examplesTriggerButton.click();
      await expect(examplesTriggerButton).toHaveClass(/ring/);
    }
  });

  test('should display example titles in examples block', async ({ page }) => {
    const examplesBlock = page.getByTestId('examples-work');
    for (const { id, title } of EXAMPLES_DATA) {
      const triggerButton = examplesBlock.getByTestId(`examples-trigger-${id}`);
      await expect(triggerButton.getByText(title)).toBeVisible();
    }
  });

  test('first example should be active by default', async ({ page }) => {
    const firstExampleImage = page.getByTestId('examples-image-1');
    await expect(firstExampleImage).toBeVisible();
  });
});

test('opens, zooms and closes work photos', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('button', { name: /Увеличить фото: Процесс замены/ });
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByTestId('photo-preview-image')).toBeVisible();
  const viewport = dialog.getByTestId('photo-viewport');
  const image = viewport.getByTestId('photo-preview-image');
  await expect
    .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  await viewport.focus();
  await page.keyboard.press('+');
  await expect(viewport).toHaveAttribute('data-scale', '1.250');
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await page.getByTestId('examples-trigger-2').click();
  await page.getByRole('button', { name: /Увеличить фото: Ремонт скола/ }).click();
  await expect(dialog.getByTestId('photo-preview-image')).toHaveAttribute('alt', /Ремонт скола/);
  await expect(viewport).toHaveAttribute('data-scale', '1.000');
  await dialog.getByRole('button', { name: 'Закрыть' }).click();
  await expect(dialog).not.toBeVisible();
});

test('opens photos in the why we block', async ({ page }) => {
  await page.goto('/');
  const photos = page.getByTestId('features-list-image').getByRole('button');
  await expect(photos).toHaveCount(3);
  for (const photo of await photos.all()) {
    await photo.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByTestId('photo-preview-image')).toBeVisible();
    await dialog.getByRole('button', { name: 'Закрыть' }).click();
    await expect(dialog).not.toBeVisible();
  }
});

test('closes photo previews without leaving a pointer focus outline', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  const photos = page.getByTestId('features-list-image').getByRole('button');
  await expect(photos).toHaveCount(3);

  for (const photo of await photos.all()) {
    await expect(photo).toHaveCSS('overflow', 'hidden');
    if (isMobile) {
      await photo.tap();
    } else {
      await photo.click();
    }

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const close = dialog.getByRole('button', { name: 'Закрыть' });
    if (isMobile) {
      await close.tap();
    } else {
      await close.click();
    }
    await expect(dialog).not.toBeVisible();
    await expect(photo).toBeFocused();
    await expect
      .poll(() => photo.evaluate((element) => getComputedStyle(element, '::after').outlineWidth))
      .toBe('0px');
  }

  await expect(photos.nth(1)).toHaveCSS('border-top-left-radius', '0px');
  await expect(photos.nth(2)).toHaveCSS('border-top-right-radius', '0px');
  await expect(photos.nth(2)).toHaveCSS('border-bottom-left-radius', '0px');
  await expect(photos.nth(2)).not.toHaveCSS('border-bottom-right-radius', '0px');
});

test('retains the keyboard focus indicator after closing a photo preview', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Keyboard interaction is tested on desktop');
  await page.goto('/');
  const photo = page.getByTestId('features-list-image').getByRole('button').first();
  await photo.click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Закрыть' }).click();
  await expect(dialog).not.toBeVisible();
  await expect(photo).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(photo).toBeFocused();
  await expect
    .poll(() => photo.evaluate((element) => getComputedStyle(element, '::after').outlineWidth))
    .toBe('2px');
});

test('zooms with the mouse wheel and pans by dragging without a zoom button', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Mouse interaction is tested on desktop');
  await page.goto('/');
  await page.getByRole('button', { name: /Увеличить фото: Процесс замены/ }).click();
  const viewport = page.getByTestId('photo-viewport');
  const image = viewport.getByTestId('photo-preview-image');
  await expect
    .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  const rect = await viewport.boundingBox();
  if (!rect) throw new Error('Photo viewport is not visible');
  const x = rect.x + rect.width / 2;
  const y = rect.y + rect.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.wheel(0, -1000);
  await expect(viewport).toHaveAttribute('data-scale', '4.000');
  await page.mouse.down();
  await page.mouse.move(x + 60, y + 40, { steps: 5 });
  await page.mouse.up();
  await expect(viewport).not.toHaveAttribute('data-offset-x', '0.00');
  await viewport.focus();
  await page.keyboard.press('0');
  await expect(viewport).toHaveAttribute('data-scale', '1.000');
  await expect(viewport).toHaveAttribute('data-offset-x', '0.00');
});

test('supports two-finger pinch and touch drag on mobile Chromium', async ({
  page,
  browserName,
  isMobile,
}) => {
  test.skip(browserName !== 'chromium' || !isMobile, 'Requires mobile Chromium touch input');
  await page.goto('/');
  await page.getByRole('button', { name: /Увеличить фото: Процесс замены/ }).tap();
  const viewport = page.getByTestId('photo-viewport');
  const image = viewport.getByTestId('photo-preview-image');
  await expect
    .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  const rect = await viewport.boundingBox();
  if (!rect) throw new Error('Photo viewport is not visible');
  const x = rect.x + rect.width / 2;
  const y = rect.y + rect.height / 2;
  const session = await page.context().newCDPSession(page);

  await session.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [
      { x: x - 25, y, id: 1 },
      { x: x + 25, y, id: 2 },
    ],
  });
  await session.send('Input.dispatchTouchEvent', {
    type: 'touchMove',
    touchPoints: [
      { x: x - 75, y, id: 1 },
      { x: x + 75, y, id: 2 },
    ],
  });
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect
    .poll(async () => Number(await viewport.getAttribute('data-scale')))
    .toBeGreaterThan(1.5);

  const before = Number(await viewport.getAttribute('data-offset-x'));
  await session.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x, y, id: 1 }],
  });
  await session.send('Input.dispatchTouchEvent', {
    type: 'touchMove',
    touchPoints: [{ x: x + 40, y, id: 1 }],
  });
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect
    .poll(async () => Number(await viewport.getAttribute('data-offset-x')))
    .toBeGreaterThan(before);
  await session.detach();
});
