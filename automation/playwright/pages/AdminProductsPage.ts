import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for /admin/products
 */
export class AdminProductsPage {
  readonly page: Page;

  readonly addProductButton: Locator;
  readonly productTableRows: Locator;
  readonly addProductDialog: Locator;

  // Add product form fields
  readonly nameInput: Locator;
  readonly priceInput: Locator;
  readonly categorySelect: Locator;
  readonly stockInput: Locator;
  readonly colorInput: Locator;
  readonly descriptionTextarea: Locator;
  readonly imageUrlInput: Locator;
  readonly submitAddButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addProductButton  = page.getByRole('button', { name: /Add Product/i }).first();
    this.productTableRows  = page.locator('tbody tr');
    this.addProductDialog  = page.getByRole('dialog');

    // Form fields (inside dialog)
    this.nameInput          = page.getByLabel(/Product Name/i);
    this.priceInput         = page.getByLabel(/Price/i);
    this.categorySelect     = page.getByRole('combobox').first();
    this.stockInput         = page.getByLabel(/Stock Quantity/i);
    this.colorInput         = page.getByLabel(/Color/i);
    this.descriptionTextarea = page.getByLabel(/Description/i);
    this.imageUrlInput      = page.getByLabel(/Product Image URL/i);
    this.submitAddButton    = page.getByRole('button', { name: /^Add Product$/i }).last();
    this.cancelButton       = page.getByRole('button', { name: /Cancel/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/admin/products');
    await this.page.waitForLoadState('networkidle');
  }

  async openAddDialog(): Promise<void> {
    await this.addProductButton.click();
    await expect(this.addProductDialog).toBeVisible({ timeout: 5_000 });
  }

  async fillProductForm(product: {
    name: string;
    price: string;
    category: string;
    stockQuantity: string;
    color?: string;
    description?: string;
    imageUrl?: string;
  }): Promise<void> {
    await this.nameInput.fill(product.name);
    await this.priceInput.fill(product.price);
    await this.categorySelect.selectOption({ value: product.category });
    await this.stockInput.fill(product.stockQuantity);
    if (product.color) await this.colorInput.fill(product.color);
    if (product.description) await this.descriptionTextarea.fill(product.description);
    if (product.imageUrl) {
      await this.imageUrlInput.clear();
      await this.imageUrlInput.fill(product.imageUrl);
      await this.page.waitForTimeout(500); // wait for URL validation
    }
  }

  async submitAddProduct(): Promise<void> {
    await this.submitAddButton.click();
  }

  async addProduct(product: {
    name: string;
    price: string;
    category: string;
    stockQuantity: string;
    imageUrl: string;
    color?: string;
    description?: string;
  }): Promise<void> {
    await this.openAddDialog();
    await this.fillProductForm(product);
    await this.submitAddProduct();
  }

  async deleteProduct(index = 0): Promise<void> {
    const deleteBtn = this.productTableRows.nth(index)
      .getByRole('button')
      .filter({ has: this.page.locator('svg[class*="lucide-trash"]') });
    // Accept the browser confirm dialog
    this.page.on('dialog', dialog => dialog.accept());
    await deleteBtn.click();
    await this.page.waitForTimeout(1_000);
  }

  async clickEditButton(index = 0): Promise<void> {
    const editBtn = this.productTableRows.nth(index)
      .getByRole('button')
      .filter({ has: this.page.locator('svg[class*="lucide-edit"]') });
    await editBtn.click();
  }

  async getProductCount(): Promise<number> {
    return this.productTableRows.count();
  }

  async expectProductInTable(name: string): Promise<void> {
    await expect(this.page.getByRole('cell', { name })).toBeVisible({ timeout: 8_000 });
  }

  async expectProductNotInTable(name: string): Promise<void> {
    await expect(this.page.getByRole('cell', { name })).not.toBeVisible({ timeout: 5_000 });
  }
}
