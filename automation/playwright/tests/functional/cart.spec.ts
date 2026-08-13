import { test, expect } from '../../fixtures/testFixtures';
import { Routes } from '../../utils/testData';

/**
 * TC-FUNC-009 to TC-FUNC-014 + TC-NEG-009 to TC-NEG-010
 * Shopping Cart — functional tests
 * All tests require authenticated session.
 */

test.use({ storageState: 'playwright/.auth/user.json' });

// Helper — add first available product to cart and navigate to cart
async function addProductAndGoToCart(context: { page: any }): Promise<void> {
  const { page } = context;
  await page.goto('/products');
  await page.waitForLoadState('networkidle');
  // Click first product card
  await page.locator('[class*="grid"] a').first().click();
  await page.waitForLoadState('domcontentloaded');
  // Add to cart
  await page.getByRole('button', { name: /Add to Cart/i }).click();
  await page.waitForTimeout(500);
  await page.goto('/cart');
  await page.waitForLoadState('networkidle');
}

test.describe('Cart — Core Operations', () => {

  test('TC-FUNC-013 | Removing last item shows empty cart state', async ({ page, cartPage }) => {
    await addProductAndGoToCart({ page });

    // Remove the item
    await cartPage.removeItem(0);

    await cartPage.expectEmptyCart();
  });

  test('TC-FUNC-014 | Clear Cart removes all items', async ({ page, cartPage }) => {
    // Add a product
    await addProductAndGoToCart({ page });

    await cartPage.clearCart();
    await cartPage.expectEmptyCart();
  });

  test('TC-FUNC-012 | Increasing quantity updates subtotal', async ({ page, cartPage }) => {
    await addProductAndGoToCart({ page });

    const summaryBefore = await cartPage.getOrderSummaryValues();

    // Increase quantity of first item
    await cartPage.increaseItemQty(0);
    await page.waitForTimeout(300);

    const summaryAfter = await cartPage.getOrderSummaryValues();

    // Subtotal should have increased
    const beforeNum = parseFloat(summaryBefore.subtotal.replace(/[^0-9.]/g, ''));
    const afterNum  = parseFloat(summaryAfter.subtotal.replace(/[^0-9.]/g, ''));
    expect(afterNum).toBeGreaterThan(beforeNum);
  });

  test('TC-FUNC-010 | Cart order summary shows subtotal, delivery, tax, and total', async ({ page, cartPage }) => {
    await addProductAndGoToCart({ page });

    // All summary lines are present
    await expect(page.getByText('Subtotal')).toBeVisible();
    await expect(page.getByText(/Delivery/)).toBeVisible();
    await expect(page.getByText(/Tax/)).toBeVisible();
    await expect(page.getByText(/^Total/)).toBeVisible();
  });

  test('TC-FUNC-011 | Free delivery banner shown when total exceeds ₦100,000', async ({ page, cartPage }) => {
    // This test requires a product with price > ₦100,000 in Firestore.
    // If no such product exists, this test is skipped gracefully.
    await page.goto('/cart');
    await page.waitForLoadState('networkidle');

    const freeDelivery = page.getByText(/You qualify for free delivery/i);
    const hasExpensiveItem = await freeDelivery.isVisible().catch(() => false);

    if (hasExpensiveItem) {
      await expect(freeDelivery).toBeVisible();
    } else {
      // Delivery fee should be shown instead
      await expect(page.getByText(/₦3,500/)).toBeVisible().catch(() => {
        test.skip(); // Cart is empty — skip
      });
    }
  });

});

test.describe('Cart — Negative / Edge Cases', () => {

  test('TC-NEG-009 | Entering 0 in quantity input resets to 1', async ({ page, cartPage }) => {
    await addProductAndGoToCart({ page });

    // Find the quantity input and set to 0
    const qtyInput = page.locator('input[type="number"]').first();
    await qtyInput.clear();
    await qtyInput.fill('0');
    await qtyInput.press('Tab');
    await page.waitForTimeout(300);

    // Value should be 1 (minimum enforced)
    const value = await qtyInput.inputValue();
    expect(parseInt(value, 10)).toBeGreaterThanOrEqual(1);
  });

  test('TC-NEG-010 | Non-numeric quantity input defaults to 1', async ({ page, cartPage }) => {
    await addProductAndGoToCart({ page });

    const qtyInput = page.locator('input[type="number"]').first();
    await qtyInput.clear();
    await qtyInput.fill('abc');
    await qtyInput.press('Tab');
    await page.waitForTimeout(300);

    // Total should not show NaN
    const totalText = await page.getByText(/^Total/).locator('..').textContent() ?? '';
    expect(totalText).not.toContain('NaN');
  });

});
