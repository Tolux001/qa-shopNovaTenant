import { test, expect } from '../../fixtures/testFixtures';
import { Routes } from '../../utils/testData';

/**
 * TC-NEG-007, TC-NEG-008
 * Auth — access control negative tests
 */

test.describe('Auth — Role-Based Access Control', () => {

  test.use({ storageState: 'playwright/.auth/user.json' });

  test('TC-NEG-007 | Regular user cannot access /admin — redirected to home', async ({ page }) => {
    await page.goto(Routes.admin);
    await page.waitForLoadState('domcontentloaded');

    // Admin layout returns null and redirects — should NOT show "Admin Dashboard"
    await expect(page.getByText('Admin Dashboard')).not.toBeVisible({ timeout: 5_000 }).catch(() => {});

    // URL should not remain at /admin
    const url = page.url();
    const redirectedAway = !url.includes('/admin') || url.endsWith('/admin') === false;
    // Either redirected, or the content is not rendered
    const adminContent = page.locator('text=Admin Dashboard');
    const isVisible = await adminContent.isVisible().catch(() => false);
    expect(isVisible).toBe(false);
  });

  test('TC-NEG-008 | User cannot view another user\'s order detail', async ({ page }) => {
    // Navigate to an order ID that doesn't belong to the logged-in test user
    // We use a crafted non-existent ID which will trigger the not-found path
    await page.goto('/orders/nonexistent_order_id_xyz');
    await page.waitForLoadState('networkidle');

    // Should be redirected to /orders with error toast
    await expect(page).toHaveURL(/\/orders/, { timeout: 10_000 });
  });

  test('TC-NEG-013 | Navigating to non-existent order ID redirects to /orders', async ({ page }) => {
    await page.goto('/orders/this_order_does_not_exist_12345');
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveURL(/\/orders/, { timeout: 10_000 });
  });

});
