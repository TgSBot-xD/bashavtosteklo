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
  await dialog.getByRole('button', { name: 'Увеличить ×2' }).click();
  await expect(dialog.getByRole('button', { name: 'Уместить на экране' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await page.getByTestId('examples-trigger-2').click();
  await page.getByRole('button', { name: /Увеличить фото: Ремонт скола/ }).click();
  await expect(dialog.getByTestId('photo-preview-image')).toHaveAttribute('alt', /Ремонт скола/);
  await expect(dialog.getByRole('button', { name: 'Увеличить ×2' })).toBeVisible();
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
