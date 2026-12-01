import { test, expect } from '@playwright/test';

test.describe('Main page E2E (DP-6)', () => {
  test('should load main page and display skeleton elements', async ({ page }) => {
    await page.goto('/main');

    // App skeleton
    await expect(page.locator('.container')).toBeVisible();
    await expect(page.locator('.content')).toBeVisible();
    await expect(page.locator('footer')).toContainText('DoPoluchki');
  });

  test('should display greeting on main page', async ({ page }) => {
    await page.goto('/main');

    await expect(page.locator('.greeting__title')).toContainText('Привет, Анна!');
    await expect(page.locator('.greeting__subtitle')).toContainText('До получки — с выгодой');
    await expect(page.locator('.greeting__notifications')).toBeVisible();
  });

  test('should display savings banner', async ({ page }) => {
    await page.goto('/main');

    await expect(page.locator('.savings__label')).toContainText('Вы сэкономили');
    await expect(page.locator('.savings__value')).toBeVisible();
    await expect(page.locator('.savings__currency')).toContainText('BYN');
    await expect(page.locator('.savings__store')).toHaveCount(3);
  });

  test('should display quick actions', async ({ page }) => {
    await page.goto('/main');

    await expect(page.locator('.quick-actions__card--cart')).toContainText('Моя корзина');
    await expect(page.locator('.quick-actions__card--search')).toContainText('Найти дешевле');
  });

  test('should display price drops section', async ({ page }) => {
    await page.goto('/main');

    await expect(page.locator('.price-drops__title')).toContainText('Цены стали ниже');
    await expect(page.locator('.price-drops__card')).toHaveCount(2);
    await expect(page.locator('.price-drops__tracking')).toContainText('Следим за 12 товарами');
  });

  test('should display bottom navigation', async ({ page }) => {
    await page.goto('/main');

    const nav = page.locator('.bottom-nav');
    await expect(nav).toBeVisible();
    await expect(nav).toContainText('Главная');
    await expect(nav).toContainText('Маркеты');
    await expect(nav).toContainText('Корзина');
    await expect(nav).toContainText('Профиль');
  });

  test('should not overflow text on narrow screens', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/main');

    await expect(page.locator('.greeting__title')).toBeVisible();
    await expect(page.locator('.quick-actions__card--search')).toBeVisible();
  });
});
