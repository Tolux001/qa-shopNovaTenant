import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for /dashboard
 */
export class DashboardPage {
  readonly page: Page;

  readonly cartItemsStat: Locator;
  readonly wishlistStat: Locator;
  readonly activeOrdersStat: Locator;
  readonly totalSpentStat: Locator;
  readonly welcomeMessage: Locator;
  readonly recentOrdersSection: Locator;
  readonly startShoppingButton: Locator;
  readonly exploreCollectionButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItemsStat        = page.getByRole('heading', { name: /Cart Items/i }).locator('..').locator('..');
    this.wishlistStat         = page.getByRole('heading', { name: /^Wishlist/i }).locator('..').locator('..');
    this.activeOrdersStat     = page.getByRole('heading', { name: /Active Orders/i }).locator('..').locator('..');
    this.totalSpentStat       = page.getByRole('heading', { name: /Total Spent/i }).locator('..').locator('..');
    this.welcomeMessage       = page.locator('h1').filter({ hasText: /Welcome back/i });
    this.recentOrdersSection  = page.locator('[class*="card"]').filter({ has: page.getByText('Recent Orders') });
    this.startShoppingButton  = page.getByRole('link', { name: /Start Shopping/i });
    this.exploreCollectionButton = page.getByRole('link', { name: /Explore Collection/i }).first();
  }

  async goto(): Promise<void> {
    await this.page.goto('/dashboard');
    await this.page.waitForLoadState('networkidle');
  }

  async expectWelcomeMessage(name?: string): Promise<void> {
    await expect(this.welcomeMessage).toBeVisible({ timeout: 10_000 });
    if (name) {
      await expect(this.welcomeMessage).toContainText(name);
    }
  }

  async expectStatCardsVisible(): Promise<void> {
    await expect(this.page.getByText('Cart Items')).toBeVisible();
    await expect(this.page.getByText('Wishlist')).toBeVisible();
    await expect(this.page.getByText('Active Orders')).toBeVisible();
    await expect(this.page.getByText('Total Spent')).toBeVisible();
  }

  async expectRedirectToLogin(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login/, { timeout: 10_000 });
  }

  async getCartStatValue(): Promise<string> {
    // The big number in the Cart Items card
    return (await this.page
      .locator('[class*="card"]').filter({ has: this.page.getByText('Cart Items') })
      .locator('div.text-2xl')
      .textContent()) ?? '0';
  }
}
