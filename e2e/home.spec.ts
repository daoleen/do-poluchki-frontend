import { test, expect } from '@playwright/test';

test.describe('DoPoluchki App E2E', () => {
  test('should load home page and display main elements', async ({ page }) => {
    await page.goto('/');

    // Check that application root and basic content loaded
    await expect(page.locator('body')).toBeVisible();

    // Check footer copyright text
    await expect(page.locator('footer')).toContainText('DoPoluchki');

    // Check home component text or button
    await expect(page.locator('body')).toContainText('куку');
  });

  test('should navigate to secured test page or handle routing', async ({ page }) => {
    await page.goto('/');
    
    const securedLink = page.locator('a[href="/test-secured"]');
    if (await securedLink.isVisible()) {
      await securedLink.click();
      await expect(page).toHaveURL(/.*test-secured/);
    }
  });
});
