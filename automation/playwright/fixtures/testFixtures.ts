import { test as base, expect, Page } from '@playwright/test';
import { LoginPage }          from '../pages/LoginPage';
import { RegisterPage }       from '../pages/RegisterPage';
import { ProductsPage }       from '../pages/ProductsPage';
import { ProductDetailPage }  from '../pages/ProductDetailPage';
import { CartPage }           from '../pages/CartPage';
import { CheckoutPage }       from '../pages/CheckoutPage';
import { OrdersPage }         from '../pages/OrdersPage';
import { WishlistPage }       from '../pages/WishlistPage';
import { DashboardPage }      from '../pages/DashboardPage';
import { AdminProductsPage }  from '../pages/AdminProductsPage';
import { TestUsers }          from '../utils/testData';

/**
 * Custom fixture type declarations.
 */
type GlamistryFixtures = {
  loginPage: LoginPage;
  registerPage: RegisterPage;
  productsPage: ProductsPage;
  productDetailPage: ProductDetailPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  ordersPage: OrdersPage;
  wishlistPage: WishlistPage;
  dashboardPage: DashboardPage;
  adminProductsPage: AdminProductsPage;

  /** Page pre-authenticated as regular user */
  authenticatedPage: Page;

  /** Page pre-authenticated as admin user */
  adminPage: Page;
};

/**
 * Extended test object with all Glamistry page objects and authenticated contexts.
 *
 * Usage:
 *   import { test } from '../fixtures/testFixtures';
 *   test('example', async ({ loginPage, productsPage }) => { ... });
 */
export const test = base.extend<GlamistryFixtures>({

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  productDetailPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  ordersPage: async ({ page }, use) => {
    await use(new OrdersPage(page));
  },

  wishlistPage: async ({ page }, use) => {
    await use(new WishlistPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  adminProductsPage: async ({ page }, use) => {
    await use(new AdminProductsPage(page));
  },

  /**
   * Provides a page already logged in as a regular user.
   * Uses stored auth state from global setup where available,
   * otherwise performs login programmatically.
   */
  authenticatedPage: async ({ page }, use) => {
    // Attempt to use stored state; if not available, log in fresh
    const storageStatePath = 'playwright/.auth/user.json';
    try {
      // Storage state already injected via playwright.config.ts project setting
      // Navigate to products to confirm auth is active
      await page.goto('/products');
      await page.waitForLoadState('domcontentloaded');

      const isLoggedIn = await page.locator('nav').getByRole('button', { name: '' }).count() > 0;

      if (!isLoggedIn) {
        await performLogin(page, TestUsers.regularUser.email, TestUsers.regularUser.password);
      }
    } catch {
      await performLogin(page, TestUsers.regularUser.email, TestUsers.regularUser.password);
    }

    await use(page);
  },

  /**
   * Provides a page already logged in as an admin user.
   */
  adminPage: async ({ page }, use) => {
    await performLogin(page, TestUsers.adminUser.email, TestUsers.adminUser.password);
    await use(page);
  },
});

async function performLogin(page: Page, email: string, password: string): Promise<void> {
  await page.goto('/login');
  await page.waitForLoadState('domcontentloaded');
  await page.getByLabel('Email Address').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page).toHaveURL(/\/products/, { timeout: 15_000 });
}

export { expect };
