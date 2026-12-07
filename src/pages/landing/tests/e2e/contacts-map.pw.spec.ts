import { test, expect } from '@playwright/test';

test.describe('contacts map block', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
  });

  test('should display map container', async ({ page }) => {
    const contacts = page.getByTestId('contacts');
    await contacts.scrollIntoViewIfNeeded();

    const mapFrame = contacts.getByTestId('contacts-map-frame');
    await expect(mapFrame).toBeVisible({ timeout: 10000 });
    await expect(mapFrame).toHaveAttribute('src', /yandex\.ru\/map-widget/);
  });

  test('should display "Открыть в Яндекс Картах" link with correct href', async ({ page }) => {
    const contacts = page.getByTestId('contacts');
    await contacts.scrollIntoViewIfNeeded();

    const link = contacts.getByRole('link', { name: 'Открыть в Яндекс Картах' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', /yandex\.ru\/maps/);
    await expect(link).toHaveAttribute('target', '_blank');
  });

  test('should display the 2GIS link with correct href', async ({ page }) => {
    const contacts = page.getByTestId('contacts');
    await contacts.scrollIntoViewIfNeeded();

    const link = contacts.getByRole('link', { name: 'Открыть в 2ГИС' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute(
      'href',
      'https://2gis.ru/ufa/geo/56.101349259825504,54.8229753078355',
    );
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('should open Yandex Maps in new tab when clicking link', async ({ page, context }) => {
    const contacts = page.getByTestId('contacts');
    await contacts.scrollIntoViewIfNeeded();

    const link = contacts.getByRole('link', { name: 'Открыть в Яндекс Картах' });

    const [newPage] = await Promise.all([context.waitForEvent('page'), link.click()]);

    await expect(newPage).toHaveURL(/yandex\.(ru|com)\/maps/);
    await newPage.close();
  });
});
