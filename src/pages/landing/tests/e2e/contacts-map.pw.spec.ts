import { test, expect } from '@playwright/test';

test.describe('contacts map block', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('https://yandex.ru/map-widget/**', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<p>Yandex map fixture</p>' }),
    );
    await page.goto('/', { waitUntil: 'domcontentloaded' });
  });

  test('should display map container', async ({ page }) => {
    const contacts = page.getByTestId('contacts');
    await contacts.scrollIntoViewIfNeeded();

    const mapFrame = contacts.getByTestId('contacts-map-frame');
    await expect(mapFrame).toBeVisible({ timeout: 10000 });
    await expect(mapFrame).toHaveAttribute('src', /yandex\.ru\/map-widget/);
    await expect(mapFrame.contentFrame().getByText('Yandex map fixture')).toBeVisible();
  });

  test('should allow switching providers when the Yandex iframe request is blocked', async ({ page }) => {
    await page.unroute('https://yandex.ru/map-widget/**');
    await page.route('https://yandex.ru/map-widget/**', (route) => route.abort('blockedbyclient'));
    await page.route('https://www.openstreetmap.org/export/embed.html**', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<p>Alternative map fixture</p>' }),
    );
    const failedRequest = page.waitForEvent('requestfailed', {
      predicate: (request) => request.url().startsWith('https://yandex.ru/map-widget/'),
    });
    await page.reload({ waitUntil: 'domcontentloaded' });

    const contacts = page.getByTestId('contacts');
    const frame = contacts.getByTestId('contacts-map-frame');
    await frame.scrollIntoViewIfNeeded();
    await failedRequest;

    await contacts.getByRole('button', { name: 'Показать OpenStreetMap' }).click();
    await expect(frame.contentFrame().getByText('Alternative map fixture')).toBeVisible();
    await expect(contacts.getByRole('link', { name: 'Открыть в Яндекс Картах' })).toBeVisible();
    await expect(contacts.getByRole('link', { name: 'Открыть в 2ГИС' })).toBeVisible();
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
    await expect(link).toHaveAttribute('href', 'https://go.2gis.com/7ovTn');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('should open Yandex Maps in new tab when clicking link', async ({ page, context }) => {
    const contacts = page.getByTestId('contacts');
    await contacts.scrollIntoViewIfNeeded();

    const link = contacts.getByRole('link', { name: 'Открыть в Яндекс Картах' });

    await context.route('https://yandex.ru/maps/**', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<p>Yandex Maps</p>' }),
    );

    const [newPage] = await Promise.all([context.waitForEvent('page'), link.click()]);

    await expect(newPage).toHaveURL(/yandex\.(ru|com)\/maps/);
    await newPage.close();
  });
});
