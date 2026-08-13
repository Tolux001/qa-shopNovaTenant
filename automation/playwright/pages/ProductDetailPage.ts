import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for /products/[id]
 */
export class ProductDetailPage {
  readonly page: Page;

  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;
  readonly wishlistButton: Locator;
  readonly quantityDisplay: Locator;
  readonly increaseQtyButton: Locator;
  readonly decreaseQtyButton: Locator;
  readonly outOfStockOverlay: Locator;
  readonly backButton: Locator;
  readonly shareButton: Locator;
  readonly descriptionTab: Locator;
  readonly reviewsTab: Locator;
  readonly inStockIndicator: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productName        = page.getByRole('heading', { level: 1 });
    this.productPrice       = page.locator('div').filter({ hasText: /₦/ }).first();
    this.addToCartButton    = page.getByRole('button', { name: /Add to Cart/i });
    this.wishlistButton     = page.locator('button').filter({ has: page.locator('svg[class*="lucide-heart"]') });
    this.quantityDisplay    = page.locator('span').filter({ hasText: /^\d+$/ }).nth(0);
    this.increaseQtyButton  = page.getByRole('button', { name: '' }).filter({ has: page.locator('svg[class*="lucide-plus"]') });
    this.decreaseQtyButton  = page.getByRole('button', { name: '' }).filter({ has: page.locator('svg[class*="lucide-minus"]') });
    this.outOfStockOverlay  = page.getByText('Out of Stock');
    this.backButton         = page.getByRole('button', { name: /Back to Products/i });
    this.shareButton        = page.locator('button').filter({ has: page.locator('svg[class*="lucide-share"]') });
    this.descriptionTab     = page.getByRole('tab', { name: /Description/i });
    this.reviewsTab         = page.getByRole('tab', { name: /Reviews/i });
    this.inStockIndicator   = page.getByText('In Stock');
  }

  async goto(productId: string): Promise<void> {
    await this.page.goto(`/products/${productId}`);
    await this.page.waitForLoadState('networkidle');
  }

  async addToCart(quantity = 1): Promise<void> {
    // Set quantity first if more than 1
    for (let i = 1; i < quantity; i++) {
      await this.increaseQtyButton.click();
    }
    await this.addToCartButton.click();
  }

  async toggleWishlist(): Promise<void> {
    await this.wishlistButton.first().click();
  }

  async expectProductLoaded(expectedName: string): Promise<void> {
    await expect(this.productName).toBeVisible({ timeout: 10_000 });
    await expect(this.productName).toContainText(expectedName);
  }

  async expectAddToCartEnabled(): Promise<void> {
    await expect(this.addToCartButton).toBeEnabled();
  }

  async expectAddToCartDisabled(): Promise<void> {
    await expect(this.addToCartButton).toBeDisabled();
  }

  async expectOutOfStockOverlay(): Promise<void> {
    await expect(this.outOfStockOverlay.first()).toBeVisible();
  }

  async getProductName(): Promise<string> {
    return (await this.productName.textContent()) ?? '';
  }
}
