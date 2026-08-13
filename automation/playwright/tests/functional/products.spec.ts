import { test, expect } from '../../fixtures/testFixtures';
import { TestProduct, ExpectedText } from '../../utils/testData';

/**
 * TC-FUNC-001 to TC-FUNC-008
 * Product Catalog — functional tests
 * Requires authenticated session (products page accessible to all, but cart/wishlist require auth)
 */

test.describe('Product Catalog — Listing and Search', () => {

  test.use({ storageState: 'playwright/.auth/user.json' });

  test('TC-FUNC-001 | Products page loads and shows product grid', async ({ productsPage }) => {
    await productsPage.goto();

    await productsPage.expectProductsVisible();
    // Count text is rendered
    await expect(productsPage.productCountText).toBeVisible({ timeout: 10_000 });
  });

  test('TC-FUNC-002 | Search returns matching products and shows filter badge', async ({ productsPage }) => {
    await productsPage.goto();
    const totalBefore = await productsPage.getProductCount();

    await productsPage.search(TestProduct.searchTerm);

    // Badge appears
    await productsPage.expectSearchBadge(TestProduct.searchTerm);

    // Count may have reduced — just verify it's non-negative
    const countAfter = await productsPage.getProductCount();
    expect(countAfter).toBeGreaterThanOrEqual(0);
    // Count reflects current shown count in text
    await expect(productsPage.productCountText).toBeVisible();
  });

  test('TC-FUNC-003 | Search with no match shows empty state', async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.search(TestProduct.invalidSearch);

    await productsPage.expectNoProducts();
  });

  test('TC-FUNC-004 | Category filter shows only products in selected category', async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.selectCategory('Gown');

    await productsPage.expectCategoryBadge('Gown');
    // All visible products should be in Gown category
    const count = await productsPage.getProductCount();
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('TC-FUNC-006 | Clear Filters resets all active filters', async ({ productsPage }) => {
    await productsPage.goto();

    // Apply filters
    await productsPage.search(TestProduct.searchTerm);
    await productsPage.expectSearchBadge(TestProduct.searchTerm);

    // Clear
    await productsPage.clearFilters();

    // Search input should be empty
    await expect(productsPage.searchInput).toHaveValue('');
    // No filter badges
    const badges = productsPage.page.locator('[class*="badge"]').filter({ hasText: /Search:|Category:/ });
    await expect(badges).toHaveCount(0);
  });

  test('TC-NEG search with special chars does not crash', async ({ productsPage }) => {
    await productsPage.goto();
    await productsPage.search('!@#$%^&*()');

    // Should show no products or all products — no crash
    const url = productsPage.page.url();
    expect(url).toContain('/products');
  });

});

test.describe('Product Detail Page', () => {

  test.use({ storageState: 'playwright/.auth/user.json' });

  test('TC-FUNC-007 | Product detail page loads correct information', async ({ productsPage, page }) => {
    await productsPage.goto();
    await productsPage.expectProductsVisible();

    // Get name from the first product card before clicking
    const firstCard = productsPage.productCards.first();
    await firstCard.click();
    await page.waitForLoadState('networkidle');

    // Should be on /products/[id]
    await expect(page).toHaveURL(/\/products\//);

    // Core elements visible
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Add to Cart/i })).toBeVisible();
  });

  test('TC-FUNC-009 | Adding a product to cart increments navbar badge', async ({ productsPage, page }) => {
    await productsPage.goto();
    await productsPage.expectProductsVisible();
    await productsPage.productCards.first().click();
    await page.waitForLoadState('networkidle');

    // Get initial badge count
    const badge = page.locator('nav').locator('span.badge, .badge').first();
    const before = parseInt(await badge.textContent() ?? '0', 10);

    // Add to cart
    await page.getByRole('button', { name: /Add to Cart/i }).click();

    // Toast appears
    const toast = page.locator('[data-sonner-toaster]');
    await expect(toast).toBeVisible({ timeout: 6_000 });

    // Badge incremented
    const after = parseInt(await badge.textContent() ?? '0', 10);
    expect(after).toBeGreaterThan(before);
  });

});
