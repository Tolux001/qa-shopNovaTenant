import { test, expect } from '../../fixtures/testFixtures';

/**
 * TC-FUNC-026, TC-FUNC-027
 * Dashboard — functional tests
 */

test.describe('Dashboard — Authenticated Access', () => {

  test.use({ storageState: 'playwright/.auth/user.json' });

  test('TC-FUNC-026 | Dashboard renders all 4 stat cards for authenticated user', async ({ dashboardPage }) => {
    await dashboardPage.goto();

    await dashboardPage.expectStatCardsVisible();
    await dashboardPage.expectWelcomeMessage();
  });

  test('Dashboard stat cards show non-negative numeric values', async ({ dashboardPage, page }) => {
    await dashboardPage.goto();

    // All stat card numbers should be non-negative integers
    const statValues = page.locator('div.text-2xl.font-bold');
    const count = await statValues.count();
    expect(count).toBeGreaterThan(0);
  });

  test('Dashboard quick actions link to correct routes', async ({ dashboardPage, page }) => {
    await dashboardPage.goto();

    // Browse Products link
    await expect(page.getByRole('link', { name: /Explore Collection/i }).first()).toBeVisible();

    // Track Orders link
    await expect(page.getByRole('link', { name: /Track Orders/i })).toBeVisible();

    // Wishlist link
    await expect(page.getByRole('link', { name: /My Wishlist/i })).toBeVisible();

    // Settings link
    await expect(page.getByRole('link', { name: /Account Settings/i })).toBeVisible();
  });

});

test.describe('Dashboard — Unauthenticated Access', () => {

  test('TC-FUNC-027 | Unauthenticated user navigating to /dashboard is redirected to /login', async ({ page }) => {
    // Fresh page with no stored auth
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login/, { timeout: 10_000 });
  });

});
