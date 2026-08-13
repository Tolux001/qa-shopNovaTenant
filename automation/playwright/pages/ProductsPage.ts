import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for /products
 */
export class ProductsPage {
  readonly page: Page;

  readonly searchInput: Locator;
  readonly categorySelect: Locator;
  readonly sortSelect: Locator;
  readonly clearFiltersButton: Locator;
  readonly productCards: Locator;
  readonly productCountText: Locator;
  readonly noProductsMessage: Locator;
  readonly filterBadges: Locator;
  readonly mobileFilterToggle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput       = page.getByPlaceholder('Search products...');
    this.categorySelect    = page.getByRole('combobox').first();
    this.sortSelect        = page.getByRole('combobox').nth(1);
    this.clearFiltersButton = page.getByRole('button', { name: /Clear Filters/i });
    this.productCards      = page.locator('[class*="grid"] > a, [class*="grid"] > div').filter({ hasText: /₦/ });
    this.productCountText  = page.locator('p').filter({ hasText: /Showing \d+ of \d+ products/ });
    this.noProductsMessage = page.getByText('No products found');
    this.filterBadges      = page.locator('[class*="badge"]').filter({ hasNotText: 'In Stock' });
    this.mobileFilterToggle = page.getByRole('button', { name: /Filters/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/products');
    await this.page.waitForLoadState('networkidle');
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    // Search is reactive — no submit needed
    await this.page.waitForTimeout(300); // debounce
  }

  async selectCategory(category: string): Promise<void> {
    await this.categorySelect.selectOption({ label: category });
  }

  async selectSort(sortLabel: string): Promise<void> {
    await this.sortSelect.selectOption({ label: sortLabel });
  }

  async clearFilters(): Promise<void> {
    await this.clearFiltersButton.click();
  }

  async getProductCount(): Promise<number> {
    return this.productCards.count();
  }

  async clickFirstProduct(): Promise<void> {
    await this.productCards.first().click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectProductsVisible(): Promise<void> {
    await expect(this.productCards.first()).toBeVisible({ timeout: 10_000 });
  }

  async expectNoProducts(): Promise<void> {
    await expect(this.noProductsMessage).toBeVisible({ timeout: 8_000 });
  }

  async expectSearchBadge(term: string): Promise<void> {
    await expect(this.page.getByText(`Search: "${term}"`)).toBeVisible();
  }

  async expectCategoryBadge(category: string): Promise<void> {
    await expect(this.page.getByText(`Category: ${category}`)).toBeVisible();
  }

  async expectProductCountText(shown: number, total: number): Promise<void> {
    await expect(this.productCountText).toContainText(`Showing ${shown} of ${total}`);
  }
}
