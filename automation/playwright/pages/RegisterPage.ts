import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for /register
 */
export class RegisterPage {
  readonly page: Page;

  readonly displayNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly createAccountButton: Locator;
  readonly googleButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.displayNameInput      = page.getByLabel(/Full Name/i);
    this.emailInput            = page.getByLabel(/Email Address/i);
    this.phoneInput            = page.getByLabel(/Phone Number/i);
    this.passwordInput         = page.getByLabel(/^Password/i);
    this.confirmPasswordInput  = page.getByLabel(/Confirm Password/i);
    this.createAccountButton   = page.getByRole('button', { name: /Create Account/i });
    this.googleButton          = page.getByRole('button', { name: /Continue with Google/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/register');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async fillDisplayName(name: string): Promise<void> {
    await this.displayNameInput.fill(name);
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPhone(phone: string): Promise<void> {
    await this.phoneInput.fill(phone);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async fillConfirmPassword(password: string): Promise<void> {
    await this.confirmPasswordInput.fill(password);
  }

  async register(opts: {
    displayName: string;
    email: string;
    phone?: string;
    password: string;
    confirmPassword: string;
  }): Promise<void> {
    await this.fillDisplayName(opts.displayName);
    await this.fillEmail(opts.email);
    if (opts.phone) await this.fillPhone(opts.phone);
    await this.fillPassword(opts.password);
    await this.fillConfirmPassword(opts.confirmPassword);
    await this.createAccountButton.click();
  }

  async expectFieldError(fieldLabel: RegExp | string, message: string): Promise<void> {
    // Errors are in a <p class="text-red-500"> following the input group
    const errorEl = this.page
      .locator('p.text-red-500')
      .filter({ hasText: message });
    await expect(errorEl).toBeVisible({ timeout: 6_000 });
  }

  async expectToBeOnProductsPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/products/, { timeout: 10_000 });
  }

  async blurField(input: Locator): Promise<void> {
    await input.focus();
    await this.page.keyboard.press('Tab');
  }
}
