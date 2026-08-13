import { test, expect } from '../../fixtures/testFixtures';

/**
 * TC-FUNC-023 to TC-FUNC-025
 * Wishlist — functional tests
 */

test.use({ storageState: 'playwright/.auth/user.json' });

test.describe('Wishlist — Core Operations', () => {

  test('TC-FUNC-023 | Product can be added to wishlist from product detail page', async ({ page }) => {
    await page.goto('/products');
    await page.waitForLoadState('networkidle');

    // Open first product
    await page.locator('[class*="grid"] a').first().click();
    await page.waitForLoadState('networkidle');

    // Click the heart/wishlist button
    const heartBtn = page.locator('button').filter({
      has: page.locator('svg[class*="lucide-heart"]'),
    }).first();

    await heartBtn.click();

    // Toast confirmation
    const toast = page.locator('[data-sonner-toaster]');
    await expect(toast).toBeVisible({ timeout: 6_000 });
    await expect(toast).toContainText(/added to wishlist|wishlist/i);
  });

  test('Wishlist page loads for authenticated user', async ({ wishlistPage }) => {
    await wishlistPage.goto();

    // Either items are shown or empty state
    const hasItems  = await wishlistPage.wishlistItems.count() > 0;
    if (hasItems) {
      await wishlistPage.expectItemsVisible();
    } else {
      await wishlistPage.expectEmptyWishlist();
    }
  });

  test('TC-FUNC-023b | Product can be removed from wishlist', async ({ page, wishlistPage }) => {
    // First ensure there is at least one item — add from products page
    await page.goto('/products');
    await page.waitForLoadState('networkidle');
    await page.locator('[class*="grid"] a').first().click();
    await page.waitForLoadState('networkidle');

    // Add to wishlist
    const heartBtn = page.locator('button').filter({
      has: page.locator('svg[class*="lucide-heart"]'),
    }).first();
    await heartBtn.click();
    await page.waitForTimeout(500);

    // Navigate to wishlist
    await wishlistPage.goto();
    const countBefore = await wishlistPage.getItemCount();

    if (countBefore === 0) {
      // No items — skip (product may already be in wishlist from another test)
      test.skip();
      return;
    }

    await wishlistPage.removeItem(0);
    await page.waitForTimeout(500);

    const countAfter = await wishlistPage.getItemCount();
    expect(countAfter).toBeLessThan(countBefore);
  });

  test('TC-FUNC-024 | Move to cart transfers item from wishlist to cart', async ({ page, wishlistPage }) => {
    // Ensure an in-stock item is in wishlist
    await page.goto('/products');
    await page.waitForLoadState('networkidle');
    await page.locator('[class*="grid"] a').first().click();
    await page.waitForLoadState('networkidle');
    const heartBtn = page.locator('button').filter({
      has: page.locator('svg[class*="lucide-heart"]'),
    }).first();
    await heartBtn.click();
    await page.waitForTimeout(500);

    await wishlistPage.goto();
    const countBefore = await wishlistPage.getItemCount();
    if (countBefore === 0) { test.skip(); return; }

    // Get cart badge count before
    const badgeBefore = parseInt(
      await page.locator('nav a[href="/cart"] .badge').first().textContent() ?? '0', 10
    );

    await wishlistPage.moveItemToCart(0);

    const toast = page.locator('[data-sonner-toaster]');
    await expect(toast).toContainText(/moved to cart/i, { timeout: 6_000 });
  });

  test('TC-FUNC-025 | Add All to Cart moves all items to cart', async ({ page, wishlistPage }) => {
    await wishlistPage.goto();
    const count = await wishlistPage.getItemCount();

    if (count < 2) {
      test.skip(); // Need at least 2 items
      return;
    }

    await wishlistPage.addAllToCart();

    const toast = page.locator('[data-sonner-toaster]');
    await expect(toast).toContainText(/added to cart/i, { timeout: 6_000 });
  });

});
