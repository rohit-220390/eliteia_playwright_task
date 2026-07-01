import { expect, test } from '@playwright/test';

test('Navigate to EPAM client work page from Services menu', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  const servicesLink = page.getByRole('link', { name: 'Services' });
  await servicesLink.hover();
  await servicesLink.click();

  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page.getByText('Client Work')).toBeVisible();
});
