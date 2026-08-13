import { Page, expect } from '@playwright/test';

/**
 * Wait for the page to finish all network requests and animations.
 * Use this after navigation to data-heavy pages.
 */
export async function waitForPageReady(page: Page): Promise<void> {
  await page.waitForLoadState('networkidle');
}

/**
 * Wait for a Sonner toast notification to appear and optionally assert its text.
 * Glamistry uses the `sonner` library — toasts render in [data-sonner-toaster].
 */
export async function expectToast(page: Page, text: string): Promise<void> {
  const toast = page.locator('[data-sonner-toaster] li, [data-sonner-toaster] [data-title]').first();
  await expect(toast).toBeVisible({ timeout: 8_000 });
  await expect(toast).toContainText(text, { timeout: 8_000 });
}

/**
 * Wait for any toast to appear (without asserting text).
 */
export async function waitForToast(page: Page): Promise<void> {
  await page.locator('[data-sonner-toaster]').waitFor({ state: 'visible', timeout: 8_000 });
}

/**
 * Dismiss any visible toast by waiting for it to auto-close.
 */
export async function dismissToast(page: Page): Promise<void> {
  const toaster = page.locator('[data-sonner-toaster]');
  try {
    await toaster.waitFor({ state: 'hidden', timeout: 6_000 });
  } catch {
    // Toast may have already gone — ignore
  }
}

/**
 * Get the current cart badge count from the navbar.
 */
export async function getCartBadgeCount(page: Page): Promise<number> {
  const badge = page.locator('nav a[href="/cart"] .badge, nav a[href="/cart"] span.badge').first();
  const text = await badge.textContent();
  return parseInt(text?.trim() ?? '0', 10);
}

/**
 * Navigate to a page and wait for it to be ready.
 */
export async function navigateTo(page: Page, path: string): Promise<void> {
  const baseURL = process.env.BASE_URL ?? 'http://localhost:3000';
  await page.goto(`${baseURL}${path}`);
  await page.waitForLoadState('domcontentloaded');
}

/**
 * Generate a unique email address for registration tests.
 */
export function uniqueEmail(): string {
  return `qa_${Date.now()}_${Math.random().toString(36).substring(2, 7)}@mailinator.com`;
}

/**
 * Check if an element is disabled.
 */
export async function isDisabled(page: Page, selector: string): Promise<boolean> {
  const element = page.locator(selector);
  return element.isDisabled();
}

/**
 * Clear and fill an input field.
 */
export async function clearAndFill(page: Page, locatorStr: string, value: string): Promise<void> {
  const input = page.locator(locatorStr);
  await input.clear();
  await input.fill(value);
}
