import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for /wishlist
 */
export class WishlistPage {
  readonly page: Page;

  readonly wishlistItems: Locator;
  readonly emptyWishlistMessage: Locator;
  readonly addAllToCartButton: Locator;
  readonly browseProductsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.wishlistItems        = page.locator('[class*="card"]').filter({ has: page.locator('img') });
    this.emptyWishlistMessage = page.getByText('Your wishlist is empty');
    this.addAllToCartButton   = page.getByRole('button', { name: /Add All to Cart/i });
    this.browseProductsLink   = page.getByRole('link', { name: /Browse Products/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/wishlist');
    await this.page.waitForLoadState('networkidle');
  }

  async getItemCount(): Promise<number> {
    return this.wishlistItems.count();
  }

  async removeItem(index = 0): Promise<void> {
    const trashBtn = this.wishlistItems.nth(index)
      .getByRole('button')
      .filter({ has: this.page.locator('svg[class*="lucide-trash"]') });
    await trashBtn.click();
    await this.page.waitForTimeout(500);
  }

  async moveItemToCart(index = 0): Promise<void> {
    const moveBtn = this.wishlistItems.nth(index).getByRole('button', { name: /Move/i });
    await moveBtn.click();
    await this.page.waitForTimeout(500);
  }

  async addItemToCart(index = 0): Promise<void> {
    const addBtn = this.wishlistItems.nth(index).getByRole('button', { name: /Add to Cart/i });
    await addBtn.click();
    await this.page.waitForTimeout(500);
  }

  async addAllToCart(): Promise<void> {
    await this.addAllToCartButton.click();
    await this.page.waitForTimeout(500);
  }

  async expectEmptyWishlist(): Promise<void> {
    await expect(this.emptyWishlistMessage).toBeVisible({ timeout: 8_000 });
  }

  async expectItemsVisible(): Promise<void> {
    await expect(this.wishlistItems.first()).toBeVisible({ timeout: 8_000 });
  }
}
