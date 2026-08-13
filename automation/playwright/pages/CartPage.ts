import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for /cart
 */
export class CartPage {
  readonly page: Page;

  readonly cartItems: Locator;
  readonly emptyCartMessage: Locator;
  readonly continueShoppingLink: Locator;
  readonly clearCartButton: Locator;
  readonly checkoutButton: Locator;
  readonly subtotalText: Locator;
  readonly deliveryText: Locator;
  readonly taxText: Locator;
  readonly totalText: Locator;
  readonly freeDeliveryBanner: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems           = page.locator('[class*="card"]').filter({ has: page.locator('img') });
    this.emptyCartMessage    = page.getByText('Your cart is empty');
    this.continueShoppingLink = page.getByRole('link', { name: /Continue Shopping/i });
    this.clearCartButton     = page.getByRole('button', { name: /Clear Cart/i });
    this.checkoutButton      = page.getByRole('link', { name: /Proceed to Checkout/i });
    this.subtotalText        = page.getByText(/Subtotal/).locator('..').locator('span').nth(1);
    this.deliveryText        = page.getByText(/Delivery/).locator('..').locator('span').nth(1);
    this.taxText             = page.getByText(/Tax/).locator('..').locator('span').nth(1);
    this.totalText           = page.locator('div').filter({ hasText: /^Total/ }).getByRole('cell').last();
    this.freeDeliveryBanner  = page.getByText(/You qualify for free delivery/i);
  }

  async goto(): Promise<void> {
    await this.page.goto('/cart');
    await this.page.waitForLoadState('networkidle');
  }

  async getItemCount(): Promise<number> {
    return this.cartItems.count();
  }

  async increaseItemQty(index = 0): Promise<void> {
    const plusBtn = this.cartItems.nth(index)
      .getByRole('button')
      .filter({ has: this.page.locator('svg[class*="lucide-plus"]') });
    await plusBtn.click();
  }

  async decreaseItemQty(index = 0): Promise<void> {
    const minusBtn = this.cartItems.nth(index)
      .getByRole('button')
      .filter({ has: this.page.locator('svg[class*="lucide-minus"]') });
    await minusBtn.click();
  }

  async removeItem(index = 0): Promise<void> {
    const trashBtn = this.cartItems.nth(index)
      .getByRole('button')
      .filter({ has: this.page.locator('svg[class*="lucide-trash"]') });
    await trashBtn.click();
  }

  async clearCart(): Promise<void> {
    await this.clearCartButton.click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectEmptyCart(): Promise<void> {
    await expect(this.emptyCartMessage).toBeVisible({ timeout: 8_000 });
  }

  async expectItemCount(count: number): Promise<void> {
    await expect(this.page.getByText(`${count} items in your cart`)).toBeVisible();
  }

  async expectFreeDelivery(): Promise<void> {
    await expect(this.freeDeliveryBanner).toBeVisible();
  }

  async getOrderSummaryValues(): Promise<{ subtotal: string; delivery: string; tax: string }> {
    const cards = this.page.locator('[class*="card"]').last();
    const rows  = cards.locator('div.flex.justify-between');
    const subtotal = await rows.nth(0).locator('span').nth(1).textContent() ?? '';
    const delivery = await rows.nth(1).locator('span').nth(1).textContent() ?? '';
    const tax      = await rows.nth(2).locator('span').nth(1).textContent() ?? '';
    return { subtotal: subtotal.trim(), delivery: delivery.trim(), tax: tax.trim() };
  }
}
