import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for /orders
 */
export class OrdersPage {
  readonly page: Page;

  readonly orderCards: Locator;
  readonly searchInput: Locator;
  readonly statusFilter: Locator;
  readonly emptyOrdersMessage: Locator;
  readonly noOrdersFoundMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.orderCards           = page.locator('[class*="card"]').filter({ has: page.locator('text=/Order #/') });
    this.searchInput          = page.getByPlaceholder(/Search by order ID/i);
    this.statusFilter         = page.getByRole('combobox');
    this.emptyOrdersMessage   = page.getByText('No orders yet');
    this.noOrdersFoundMessage = page.getByText('No orders found');
  }

  async goto(): Promise<void> {
    await this.page.goto('/orders');
    await this.page.waitForLoadState('networkidle');
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.page.waitForTimeout(300);
  }

  async filterByStatus(status: string): Promise<void> {
    await this.statusFilter.selectOption({ label: status });
  }

  async getOrderCount(): Promise<number> {
    return this.orderCards.count();
  }

  async clickViewDetails(index = 0): Promise<void> {
    const viewBtn = this.orderCards.nth(index).getByRole('link', { name: /View Details/i });
    await viewBtn.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectOrdersVisible(): Promise<void> {
    // Either orders exist, or the empty state is shown — both are valid
    const hasOrders = await this.orderCards.count() > 0;
    if (!hasOrders) {
      await expect(this.emptyOrdersMessage).toBeVisible({ timeout: 8_000 });
    } else {
      await expect(this.orderCards.first()).toBeVisible();
    }
  }

  async expectRedirectToLogin(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login/, { timeout: 10_000 });
  }
}
