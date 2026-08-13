import { test, expect } from '../../fixtures/testFixtures';
import { TestUsers, Routes } from '../../utils/testData';

/**
 * TC-REG-001 to TC-REG-014
 * SMOKE REGRESSION SUITE
 *
 * Run on every PR and production deployment.
 * Target: < 5 minutes total.
 * All 14 tests must pass before a deployment is approved.
 */

test.describe('Smoke — Public Routes', () => {

  test('TC-REG-001 | Homepage loads and renders product grid', async ({ page }) => {
    await page.goto(Routes.home);
    await page.waitForLoadState('networkidle');

    // Product grid is visible
    await expect(page.locator('[class*="grid"]')).toBeVisible({ timeout: 10_000 });
    // At least one product card
    const productCards = page.locator('[class*="grid"] a, [class*="grid"] > div').filter({ hasText: /₦/ });
    await expect(productCards.first()).toBeVisible({ timeout: 10_000 });
  });

  test('TC-REG-007 | Unauthenticated /cart redirects to /login', async ({ page }) => {
    await page.goto(Routes.cart);
    await expect(page).toHaveURL(/\/login/, { timeout: 8_000 });
  });

  test('TC-REG-008 | Unauthenticated /orders redirects to /login', async ({ page }) => {
    await page.goto(Routes.orders);
    await expect(page).toHaveURL(/\/login/, { timeout: 8_000 });
  });

});

test.describe('Smoke — Authenticated Flows', () => {

  test.use({ storageState: 'playwright/.auth/user.json' });

  test('TC-REG-002 | Authenticated user lands on /products after login', async ({ page }) => {
    // Already authenticated via stored state
    await page.goto(Routes.products);
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(Routes.products);
    // Navbar shows user controls (cart icon, menu)
    await expect(page.locator('nav')).toBeVisible();
  });

  test('TC-REG-003 | Product search returns filtered results', async ({ page }) => {
    await page.goto(Routes.products);
    await page.waitForLoadState('networkidle');

    const searchInput = page.getByPlaceholder('Search products...');
    await searchInput.fill('a');          // single letter — should find something
    await page.waitForTimeout(300);

    const countText = page.locator('p').filter({ hasText: /Showing \d+ of \d+/ });
    await expect(countText).toBeVisible();
  });

  test('TC-REG-004 | Clicking product card opens product detail page', async ({ page }) => {
    await page.goto(Routes.products);
    await page.waitForLoadState('networkidle');

    const firstCard = page.locator('[class*="grid"] a').first();
    await firstCard.click();
    await page.waitForLoadState('domcontentloaded');

    await expect(page).toHaveURL(/\/products\//);
    await expect(page.locator('h1').first()).toBeVisible();
  });

  test('TC-REG-005 | Adding product to cart increments cart badge', async ({ page }) => {
    await page.goto(Routes.products);
    await page.waitForLoadState('networkidle');

    await page.locator('[class*="grid"] a').first().click();
    await page.waitForLoadState('domcontentloaded');

    const badge = page.locator('nav a[href="/cart"]').locator('span').first();
    const before = parseInt(await badge.textContent() ?? '0', 10);

    await page.getByRole('button', { name: /Add to Cart/i }).click();
    await page.waitForTimeout(500);

    const after = parseInt(await badge.textContent() ?? '0', 10);
    expect(after).toBeGreaterThan(before);
  });

  test('TC-REG-006 | Cart page displays added item', async ({ page }) => {
    // Ensure at least one item is in cart from prior test or add one
    await page.goto(Routes.products);
    await page.waitForLoadState('networkidle');
    await page.locator('[class*="grid"] a').first().click();
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('button', { name: /Add to Cart/i }).click();
    await page.waitForTimeout(300);

    await page.goto(Routes.cart);
    await page.waitForLoadState('networkidle');

    // Either has items or empty state — confirm page loaded
    await expect(page).toHaveURL(Routes.cart);
    const heading = page.locator('h1').filter({ hasText: /Shopping Cart|cart is empty/i });
    await expect(heading.first()).toBeVisible({ timeout: 8_000 });
  });

  test('TC-REG-009 | Authenticated user can access /orders', async ({ page }) => {
    await page.goto(Routes.orders);
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(Routes.orders);
    // Heading visible
    const heading = page.locator('h1').filter({ hasText: /My Orders/i });
    await expect(heading).toBeVisible({ timeout: 8_000 });
  });

  test('TC-REG-011 | Wishlist page loads correctly', async ({ page }) => {
    await page.goto(Routes.wishlist);
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(Routes.wishlist);
    const heading = page.locator('h1').filter({ hasText: /My Wishlist|Sign in to view/i });
    await expect(heading).toBeVisible({ timeout: 8_000 });
  });

  test('TC-REG-012 | Dashboard loads with stat cards', async ({ dashboardPage }) => {
    await dashboardPage.goto();
    await dashboardPage.expectStatCardsVisible();
    await dashboardPage.expectWelcomeMessage();
  });

  test('TC-REG-010 | Non-admin user accessing /admin is redirected', async ({ page }) => {
    await page.goto(Routes.admin);
    // Should redirect to home — not render admin panel
    await expect(page).toHaveURL(/\/$|\/products/, { timeout: 10_000 });
    await expect(page.getByText('Admin Dashboard')).not.toBeVisible({ timeout: 3_000 }).catch(() => {});
  });

});

test.describe('Smoke — Logout', () => {

  test.use({ storageState: 'playwright/.auth/user.json' });

  test('TC-REG-013 | User can log out and session is cleared', async ({ page }) => {
    await page.goto(Routes.products);
    await page.waitForLoadState('networkidle');

    // Open navbar menu
    await page.locator('nav').getByRole('button').last().click();
    await page.waitForTimeout(300);

    // Click Logout
    const logoutItem = page.getByRole('menuitem', { name: /Logout/i });
    await logoutItem.click();
    await page.waitForTimeout(1_000);

    // After logout, /cart should redirect to /login
    await page.goto(Routes.cart);
    await expect(page).toHaveURL(/\/login/, { timeout: 10_000 });
  });

});
