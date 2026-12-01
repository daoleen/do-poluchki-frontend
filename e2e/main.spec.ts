import { test, expect } from '@playwright/test';

// После коммита DP-6 (`14583b1`) скелет приложения (app.html) больше не содержит
// `.container` (mat-drawer-container) и `<footer>` — вместо них `<div class="content">`
// с `<router-outlet>` и нижней навигацией `.bottom-nav`.
// Роут `/main` защищён UserGuard и требует аутентификации Keycloak,
// поэтому без логина происходит редирект на страницу входа.

test.describe('Main page E2E (DP-6)', () => {
  test('should redirect unauthenticated user to Keycloak login', async ({ page }) => {
    await page.goto('/main');

    // UserGuard вызывает userService.login() -> редирект на Keycloak
    await expect(page).toHaveURL(/realms\/do-poluchki-app/, { timeout: 10000 });
    await expect(page.locator('body')).toContainText('Вход в аккаунт');
  });

  test('should render application skeleton with bottom navigation', async ({ page }) => {
    // Bottom-nav рендерится в корневом компоненте App (вне router-outlet),
    // поэтому доступна на любой странице, включая публичную `/`.
    await page.goto('/');

    const nav = page.locator('.bottom-nav');
    await expect(nav).toBeVisible();
    await expect(nav).toContainText('Главная');
    await expect(nav).toContainText('Маркеты');
    await expect(nav).toContainText('Корзина');
    await expect(nav).toContainText('Профиль');
  });

  test('bottom navigation links should point to skeleton routes', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.bottom-nav a[href="/main"]')).toBeVisible();
    await expect(page.locator('.bottom-nav a[href="/marketplaces"]')).toBeVisible();
    await expect(page.locator('.bottom-nav a[href="/cart"]')).toBeVisible();
    await expect(page.locator('.bottom-nav a[href="/profile"]')).toBeVisible();
  });

  // Тесты контента главной страницы (greeting "Привет, Анна!", savings-баннер,
  // quick actions, price drops) требуют аутентифицированного пользователя
  // (route `/main` защищён UserGuard / Keycloak). Для их выполнения нужен
  // E2E-пользователь с учётными данными — см. docs/main-page.md.
});
