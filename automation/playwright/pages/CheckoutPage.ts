import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for /checkout
 */
export class CheckoutPage {
  readonly page: Page;

  readonly fullNameInput: Locator;
  readonly phoneInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly countryInput: Locator;
  readonly payButton: Locator;
  readonly currencyUnsupportedAlert: Locator;
  readonly paymentErrorAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fullNameInput           = page.getByLabel(/Full Name/i);
    this.phoneInput              = page.getByLabel(/Phone Number/i);
    this.addressInput            = page.getByLabel(/Street Address/i);
    this.cityInput               = page.getByLabel(/City/i);
    this.stateInput              = page.getByLabel(/State/i);
    this.zipCodeInput            = page.getByLabel(/ZIP Code/i);
    this.countryInput            = page.getByLabel(/Country/i);
    this.payButton               = page.getByRole('button', { name: /Pay /i });
    this.currencyUnsupportedAlert = page.getByText(/Currency Not Supported/i);
    this.paymentErrorAlert       = page.getByRole('alert').filter({ hasText: /payment/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/checkout');
    await this.page.waitForLoadState('domcontentloaded');
  }

  async fillShippingAddress(address: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode?: string;
    country?: string;
  }): Promise<void> {
    await this.fullNameInput.clear();
    await this.fullNameInput.fill(address.fullName);
    await this.phoneInput.clear();
    await this.phoneInput.fill(address.phone);
    await this.addressInput.fill(address.address);
    await this.cityInput.fill(address.city);
    await this.stateInput.fill(address.state);
    if (address.zipCode) await this.zipCodeInput.fill(address.zipCode);
    if (address.country) {
      await this.countryInput.clear();
      await this.countryInput.fill(address.country);
    }
  }

  async isPayButtonEnabled(): Promise<boolean> {
    return !(await this.payButton.isDisabled());
  }

  async expectPayButtonDisabled(): Promise<void> {
    await expect(this.payButton).toBeDisabled({ timeout: 5_000 });
  }

  async expectPayButtonEnabled(): Promise<void> {
    await expect(this.payButton).toBeEnabled({ timeout: 5_000 });
  }

  async expectCurrencyUnsupportedAlert(): Promise<void> {
    await expect(this.currencyUnsupportedAlert).toBeVisible();
  }

  async expectRedirectToCart(): Promise<void> {
    await expect(this.page).toHaveURL(/\/cart/, { timeout: 10_000 });
  }

  async expectRedirectToLogin(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login/, { timeout: 10_000 });
  }
}
