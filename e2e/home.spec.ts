import { test, expect } from '@playwright/test';

// После коммита DP-6 (`14583b1`): футер и роут `/test-secured` удалены,
// добавлена нижняя навигация `.bottom-nav` в скелете приложения.

test.describe('DoPoluchki App E2E', () => {
  test('should load home page and display main elements', async ({ page }) => {
    await page.goto('/');

    // Check that application root and basic content loaded
    await expect(page.locator('body')).toBeVisible();

    // Check home component text or button
    await expect(page.locator('body')).toContainText('куку');
  });

  test('should have link to main page instead of removed secured route', async ({ page }) => {
    await page.goto('/');

    // Роут `/test-secured` заменён на `/main` (коммит DP-6).
    // Линк /main есть и в HomeComponent, и в bottom-nav — проверяем наличие.
    await expect(page.locator('a[href="/main"]').first()).toBeVisible();
  });

  test('should navigate to main page and hit auth guard', async ({ page }) => {
    await page.goto('/');

    await page.locator('a[href="/main"]').first().click();

    // `/main` защищён UserGuard — без аутентификации редирект на Keycloak
    await expect(page).toHaveURL(/realms\/do-poluchki-app/, { timeout: 10000 });
  });
});
