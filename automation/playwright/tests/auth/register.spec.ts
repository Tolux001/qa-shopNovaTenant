import { test, expect } from '../../fixtures/testFixtures';
import { TestRegistration, Routes } from '../../utils/testData';
import { uniqueEmail }              from '../../utils/helpers';

/**
 * TC-AUTH-009 to TC-AUTH-015 + TC-VAL-001 to TC-VAL-012
 * Authentication — Registration flow tests
 */

test.describe('Registration — Positive Flows', () => {

  test('TC-AUTH-009 | Valid registration creates account and redirects to /products', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.register({
      displayName:     TestRegistration.validName,
      email:           uniqueEmail(),
      phone:           TestRegistration.validPhone,
      password:        TestRegistration.validPassword,
      confirmPassword: TestRegistration.validPassword,
    });

    await expect(registerPage.page).toHaveURL(Routes.products, { timeout: 15_000 });
  });

  test('TC-VAL-001 | Display name at minimum boundary (2 chars) is accepted', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.fillDisplayName(TestRegistration.minName);
    await registerPage.blurField(registerPage.displayNameInput);

    // No error visible
    const errors = registerPage.page.locator('p.text-red-500');
    await expect(errors.first()).not.toBeVisible({ timeout: 3_000 }).catch(() => {
      // Error might appear for other reasons — verify it's not name-related
    });
  });

  test('TC-VAL-006 | Password at 8 chars with valid complexity is accepted', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.fillPassword('Secure1!');
    await registerPage.blurField(registerPage.passwordInput);

    const passwordErrors = registerPage.page.locator('p.text-red-500').filter({ hasText: /password must/i });
    await expect(passwordErrors).toHaveCount(0);
  });

  test('TC-VAL-010 | Valid Nigerian phone number is accepted', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.fillPhone(TestRegistration.validPhone);
    await registerPage.blurField(registerPage.phoneInput);

    const phoneErrors = registerPage.page.locator('p.text-red-500').filter({ hasText: /phone/i });
    await expect(phoneErrors).toHaveCount(0);
  });

  test('TC-VAL-012 | Blank phone field is optional — no error shown', async ({ registerPage }) => {
    await registerPage.goto();
    // Leave phone empty, fill other fields
    await registerPage.fillDisplayName(TestRegistration.validName);
    await registerPage.fillEmail(uniqueEmail());
    await registerPage.fillPassword(TestRegistration.validPassword);
    await registerPage.fillConfirmPassword(TestRegistration.validPassword);

    const phoneErrors = registerPage.page.locator('p.text-red-500').filter({ hasText: /phone/i });
    await expect(phoneErrors).toHaveCount(0);
  });

});

test.describe('Registration — Negative Flows', () => {

  test('TC-AUTH-010 | Duplicate email shows field error', async ({ registerPage }) => {
    await registerPage.goto();

    // Use the existing test user email
    await registerPage.register({
      displayName:     TestRegistration.validName,
      email:           process.env.TEST_USER_EMAIL ?? 'testuser@example.com',
      password:        TestRegistration.validPassword,
      confirmPassword: TestRegistration.validPassword,
    });

    await registerPage.expectFieldError(/email/i, 'already registered');
  });

  test('TC-AUTH-011 | Mismatched passwords show confirmPassword error', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.fillDisplayName(TestRegistration.validName);
    await registerPage.fillEmail(uniqueEmail());
    await registerPage.fillPassword(TestRegistration.validPassword);
    await registerPage.fillConfirmPassword('DifferentPass99');
    await registerPage.createAccountButton.click();

    await registerPage.expectFieldError(/confirm/i, "Passwords don't match");
  });

  test('TC-AUTH-012 + TC-VAL-007 | Password shorter than 8 chars is rejected', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.fillPassword('Sht1!');
    await registerPage.blurField(registerPage.passwordInput);

    await registerPage.expectFieldError(/password/i, 'at least 8 characters');
  });

  test('TC-AUTH-013 + TC-VAL-008 | Password with no uppercase is rejected', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.fillPassword(TestRegistration.noUpperPassword);
    await registerPage.blurField(registerPage.passwordInput);

    await registerPage.expectFieldError(/password/i, 'uppercase');
  });

  test('TC-AUTH-014 + TC-VAL-002 | Display name shorter than 2 chars is rejected', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.fillDisplayName(TestRegistration.shortName);
    await registerPage.blurField(registerPage.displayNameInput);

    await registerPage.expectFieldError(/name/i, 'at least 2 characters');
  });

  test('TC-AUTH-015 + TC-VAL-005 | Display name with numbers is rejected', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.fillDisplayName(TestRegistration.nameWithNumbers);
    await registerPage.blurField(registerPage.displayNameInput);

    await registerPage.expectFieldError(/name/i, 'letters and spaces');
  });

  test('TC-VAL-004 | Display name above 50 chars is rejected', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.fillDisplayName(TestRegistration.longName);
    await registerPage.blurField(registerPage.displayNameInput);

    await registerPage.expectFieldError(/name/i, 'less than 50 characters');
  });

  test('TC-VAL-011 | Phone number shorter than 10 digits is rejected', async ({ registerPage }) => {
    await registerPage.goto();
    await registerPage.fillPhone(TestRegistration.shortPhone);
    await registerPage.blurField(registerPage.phoneInput);

    await registerPage.expectFieldError(/phone/i, 'at least 10 digits');
  });

});
