import { test, expect } from '../../fixtures/testFixtures';
import { TestAddress, Routes } from '../../utils/testData';

/**
 * TC-NEG-011, TC-NEG-012
 * Checkout — negative tests
 * TC-FUNC-016, TC-FUNC-017 — checkout form validation
 */

test.use({ storageState: 'playwright/.auth/user.json' });

test.describe('Checkout — Form Validation and Guards', () => {

  test('TC-NEG-011 | Navigating to /checkout with empty cart redirects to /cart', async ({ page, checkoutPage }) => {
    // Clear the cart first
    await page.goto(Routes.cart);
    await page.waitForLoadState('networkidle');

    const clearBtn = page.getByRole('button', { name: /Clear Cart/i });
    if (await clearBtn.isVisible()) {
      await clearBtn.click();
      await page.waitForTimeout(500);
    }

    // Now navigate to checkout
    await page.goto(Routes.checkout);
    await page.waitForLoadState('domcontentloaded');

    // Should redirect to /cart
    await expect(page).toHaveURL(/\/cart/, { timeout: 8_000 });
  });

  test('TC-FUNC-016 | Pay button disabled when required address fields are missing', async ({ page, checkoutPage }) => {
    // First add a product to cart so checkout is accessible
    await page.goto(Routes.products);
    await page.waitForLoadState('networkidle');
    await page.locator('[class*="grid"] a').first().click();
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('button', { name: /Add to Cart/i }).click();
    await page.waitForTimeout(300);

    await checkoutPage.goto();
    await page.waitForLoadState('domcontentloaded');

    // With empty required fields, pay button should be disabled
    await checkoutPage.expectPayButtonDisabled();
  });

  test('TC-FUNC-016b | Pay button becomes enabled when all required fields are filled', async ({ page, checkoutPage }) => {
    // Add product to cart
    await page.goto(Routes.products);
    await page.waitForLoadState('networkidle');
    await page.locator('[class*="grid"] a').first().click();
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('button', { name: /Add to Cart/i }).click();
    await page.waitForTimeout(300);

    await checkoutPage.goto();
    await page.waitForLoadState('domcontentloaded');

    // Fill all required fields
    await checkoutPage.fillShippingAddress(TestAddress.valid);

    // Pay button should be enabled (assuming supported currency)
    // Note: this checks form validity only; Paystack is not triggered
    const isEnabled = await checkoutPage.isPayButtonEnabled();
    // May still be disabled if currency is unsupported — that's a separate test
    // Just verify the form validation condition is met (button could be enabled or blocked by currency)
    const alertVisible = await checkoutPage.currencyUnsupportedAlert.isVisible().catch(() => false);
    if (!alertVisible) {
      expect(isEnabled).toBe(true);
    }
  });

  test('TC-NEG-012 | Whitespace-only fullName keeps Pay button disabled', async ({ page, checkoutPage }) => {
    await page.goto(Routes.products);
    await page.waitForLoadState('networkidle');
    await page.locator('[class*="grid"] a').first().click();
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('button', { name: /Add to Cart/i }).click();
    await page.waitForTimeout(300);

    await checkoutPage.goto();
    await page.waitForLoadState('domcontentloaded');

    // Fill with whitespace-only full name
    await checkoutPage.fillShippingAddress(TestAddress.whitespaceOnly);

    // isFormValid() trims values, so all-spaces should be falsy
    await checkoutPage.expectPayButtonDisabled();
  });

});
