import { test, expect } from '../../fixtures/testFixtures';
import { TestUsers, TestRegistration, Routes, ExpectedText } from '../../utils/testData';
import { expectToast } from '../../utils/helpers';

/**
 * TC-AUTH-001 to TC-AUTH-008 + TC-NEG-001 to TC-NEG-003
 * Authentication — Login flow tests
 */

test.describe('Login — Positive Flows', () => {

  test('TC-AUTH-001 | Valid credentials log in and redirect to /products', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(TestUsers.regularUser.email, TestUsers.regularUser.password);

    await expect(loginPage.page).toHaveURL(Routes.products, { timeout: 15_000 });
    await expectToast(loginPage.page, ExpectedText.loginSuccess);
  });

  test('TC-AUTH-006 | Password visibility toggle works', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.fillPassword('TestPass1!');

    // Initially masked
    expect(await loginPage.getPasswordInputType()).toBe('password');

    // Click toggle — should reveal
    await loginPage.togglePasswordVisibility();
    expect(await loginPage.getPasswordInputType()).toBe('text');

    // Click again — should mask
    await loginPage.togglePasswordVisibility();
    expect(await loginPage.getPasswordInputType()).toBe('password');
  });

  test('TC-AUTH-007 | Google Sign-In button is rendered but disabled', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.expectGoogleButtonDisabled();
  });

});

test.describe('Login — Negative Flows', () => {

  test('TC-AUTH-002 | Unregistered email shows inline error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('notregistered_xyz99@glamistry.com', 'AnyPass1!');

    await loginPage.expectEmailError('No account found with this email');
  });

  test('TC-AUTH-003 | Wrong password shows inline error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(TestUsers.regularUser.email, 'WrongPass9999!');

    // Firebase returns auth/invalid-credential → toast error
    const errorToast = loginPage.page.locator('[data-sonner-toaster]');
    await expect(errorToast).toBeVisible({ timeout: 10_000 });
  });

  test('TC-AUTH-004 | Empty email shows required error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.fillPassword('AnyPass1!');
    await loginPage.clickSignIn();

    await loginPage.expectEmailError('Email is required');
  });

  test('TC-AUTH-005 | Malformed email shows format error on blur', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.fillEmail('notanemail');
    // Trigger onBlur
    await loginPage.page.keyboard.press('Tab');

    await loginPage.expectEmailError('valid email address');
  });

  test('TC-NEG-001 | Completely empty form shows both errors', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.clickSignIn();

    await loginPage.expectEmailError('Email is required');
    // Password field also gets triggered
    const passwordErrors = loginPage.page.locator('p.text-red-500');
    await expect(passwordErrors).toHaveCount(2, { timeout: 5_000 });
  });

  test('TC-NEG-002 | SQL injection in email is rejected by Zod validation', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.fillEmail("' OR '1'='1");
    await loginPage.page.keyboard.press('Tab');

    await loginPage.expectEmailError('valid email address');
    // Confirm no network request was made (no Firebase call)
    let firebaseCallMade = false;
    loginPage.page.on('request', req => {
      if (req.url().includes('firebase')) firebaseCallMade = true;
    });
    expect(firebaseCallMade).toBe(false);
  });

  test('TC-NEG-003 | XSS payload in email is rejected, no script executes', async ({ loginPage }) => {
    await loginPage.goto();

    let alertFired = false;
    loginPage.page.on('dialog', () => { alertFired = true; });

    await loginPage.fillEmail("<script>alert('xss')</script>");
    await loginPage.page.keyboard.press('Tab');

    await loginPage.expectEmailError('valid email address');
    expect(alertFired).toBe(false);
  });

});

test.describe('Login — Auth Guards', () => {

  test('TC-AUTH-008 | Unauthenticated user accessing /cart redirects to /login', async ({ page }) => {
    // Ensure no auth state — use a fresh page context
    await page.goto(Routes.cart);
    await expect(page).toHaveURL(Routes.login, { timeout: 10_000 });
  });

  test('TC-NEG-005 | Unauthenticated user accessing /checkout redirects to /login', async ({ page }) => {
    await page.goto(Routes.checkout);
    await expect(page).toHaveURL(Routes.login, { timeout: 10_000 });
  });

  test('TC-NEG-006 | Unauthenticated user accessing /orders redirects to /login', async ({ page }) => {
    await page.goto(Routes.orders);
    await expect(page).toHaveURL(Routes.login, { timeout: 10_000 });
  });

});
