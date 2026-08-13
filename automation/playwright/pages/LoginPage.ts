import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for /login
 * Encapsulates all selectors and actions for the login form.
 */
export class LoginPage {
  readonly page: Page;

  // Locators
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly passwordToggleBtn: Locator;
  readonly signInButton: Locator;
  readonly googleSignInButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly emailError: Locator;
  readonly passwordError: Locator;
  readonly googleErrorAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput       = page.getByLabel('Email Address');
    this.passwordInput    = page.getByLabel('Password');
    this.passwordToggleBtn = page.locator('button[type="button"]').filter({ hasText: '' }).first();
    this.signInButton     = page.getByRole('button', { name: 'Sign In' });
    this.googleSignInButton = page.getByRole('button', { name: /Continue with Google/i });
    this.forgotPasswordLink = page.getByRole('button', { name: /Forgot your password/i });
    this.emailError       = page.locator('p.text-red-500').first();
    this.passwordError    = page.locator('p.text-red-500').nth(1);
    this.googleErrorAlert = page.locator('[role="alert"]');
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickSignIn(): Promise<void> {
    await this.signInButton.click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickSignIn();
  }

  async togglePasswordVisibility(): Promise<void> {
    // The eye-icon button is the only ghost button inside the password div
    const toggleBtn = this.page
      .locator('div.relative')
      .filter({ has: this.passwordInput })
      .getByRole('button');
    await toggleBtn.click();
  }

  async expectEmailError(message: string): Promise<void> {
    await expect(this.emailError).toBeVisible();
    await expect(this.emailError).toContainText(message);
  }

  async expectPasswordError(message: string): Promise<void> {
    await expect(this.passwordError).toBeVisible();
    await expect(this.passwordError).toContainText(message);
  }

  async expectGoogleButtonDisabled(): Promise<void> {
    await expect(this.googleSignInButton).toBeDisabled();
  }

  async expectToBeOnProductsPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/products/);
  }

  async expectSignInButtonEnabled(): Promise<boolean> {
    return !(await this.signInButton.isDisabled());
  }

  async getPasswordInputType(): Promise<string | null> {
    return this.passwordInput.getAttribute('type');
  }
}
