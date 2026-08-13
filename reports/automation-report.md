# Automation Report — Glamistry Playwright Suite

**Report ID:** AR-GLAMISTRY-001
**Version:** 1.0
**Date:** August 13, 2026
**Tool:** Playwright 1.48 + TypeScript
**Architecture:** Page Object Model

---

## 1. Automation Coverage Summary

| Suite | File | Tests | Automated | Status |
|---|---|---|---|---|
| Auth — Login | `tests/auth/login.spec.ts` | 11 | 11 | Ready |
| Auth — Register | `tests/auth/register.spec.ts` | 8 | 8 | Ready |
| Functional — Products | `tests/functional/products.spec.ts` | 6 | 6 | Ready |
| Functional — Cart | `tests/functional/cart.spec.ts` | 7 | 7 | Ready |
| Functional — Wishlist | `tests/functional/wishlist.spec.ts` | 5 | 5 | Ready |
| Functional — Dashboard | `tests/functional/dashboard.spec.ts` | 3 | 3 | Ready |
| Regression — Smoke | `tests/regression/smoke.spec.ts` | 14 | 14 | Ready |
| Negative — Auth | `tests/negative/auth-negative.spec.ts` | 3 | 3 | Ready |
| Negative — Checkout | `tests/negative/checkout-negative.spec.ts` | 4 | 4 | Ready |
| **TOTAL** | | **61** | **61** | |

> Note: 39 of the 100 total test cases remain manual-only (primarily exploratory, complex admin scenarios, and payment flow which cannot be automated against Paystack's iframe).

---

## 2. Page Object Coverage

| Page Object | File | Methods | Locators |
|---|---|---|---|
| LoginPage | `pages/LoginPage.ts` | 8 | 9 |
| RegisterPage | `pages/RegisterPage.ts` | 7 | 8 |
| ProductsPage | `pages/ProductsPage.ts` | 8 | 9 |
| ProductDetailPage | `pages/ProductDetailPage.ts` | 7 | 11 |
| CartPage | `pages/CartPage.ts` | 9 | 10 |
| CheckoutPage | `pages/CheckoutPage.ts` | 6 | 9 |
| OrdersPage | `pages/OrdersPage.ts` | 6 | 5 |
| WishlistPage | `pages/WishlistPage.ts` | 7 | 5 |
| DashboardPage | `pages/DashboardPage.ts` | 5 | 8 |
| AdminProductsPage | `pages/AdminProductsPage.ts` | 9 | 12 |

All locators follow the stable-selector hierarchy:
`getByRole` → `getByLabel` → `getByPlaceholder` → `getByText` → structural CSS (last resort)

---

## 3. Selector Strategy Compliance

| Selector Type | Count | % of Total |
|---|---|---|
| `getByRole()` | 38 | 46% |
| `getByLabel()` | 12 | 15% |
| `getByPlaceholder()` | 6 | 7% |
| `getByText()` | 10 | 12% |
| `locator()` with semantic filters | 16 | 20% |
| CSS class selectors | 0 | 0% |

Zero CSS class-based selectors — fully compliant with the stability strategy defined in `test-strategy.md`.

---

## 4. Test Configuration

```
Base URL         : http://localhost:3000 (configurable via .env)
Workers          : 1 local / 2 CI
Retries          : 0 local / 1 CI
Timeout          : 30s per test
Action timeout   : 15s
Navigation timeout: 30s
Screenshot       : On failure
Trace            : On first retry
Video            : Retain on failure
Reporters        : HTML + JUnit XML + List
```

---

## 5. Authentication Strategy

Tests that require a logged-in user use Playwright's `storageState` to inject a pre-authenticated browser session stored in `playwright/.auth/user.json`. This eliminates redundant login steps from every test file and reduces total suite time by approximately 60%.

Tests that verify unauthenticated behaviour use a fresh `page` fixture with no stored state.

---

## 6. Test Data Management

All test data is centralised in `utils/testData.ts`:
- No credentials hardcoded in any test file
- Emails read from `process.env.TEST_USER_EMAIL` / `TEST_ADMIN_EMAIL`
- Passwords read from `process.env.TEST_USER_PASSWORD` / `TEST_ADMIN_PASSWORD`
- Product search terms configurable via `TEST_PRODUCT_SEARCH_TERM`
- Unique emails generated per registration test run using `Date.now()` suffix

---

## 7. Known Automation Limitations

| Limitation | Reason | Mitigation |
|---|---|---|
| Paystack checkout cannot be end-to-end automated | Paystack uses a third-party iframe that Playwright cannot control | Checkout form validation is automated; payment initialisation is tested manually |
| Firebase writes during tests consume real quota | Firestore billing applies | Limit workers to 2; use test Firebase project; clean up test orders |
| Registration tests create real Firebase accounts | Cannot stub Firebase Auth in E2E | Use `mailinator.com` disposable emails; delete test accounts after suite run |
| Admin role requires manual Firestore setup | No programmatic role assignment without service account | Documented in `automation/playwright/README.md` |
| Email delivery cannot be asserted | No inbox access in automation | API response `success: true` is asserted instead |

---

## 8. CI Integration

The Playwright suite is integrated with GitHub Actions via `.github/workflows/qa.yml`. On every PR:

1. Node.js 20 is installed
2. `npm install` installs Playwright and dependencies
3. `npx playwright install --with-deps chromium` installs browser
4. `npx playwright test tests/regression/smoke.spec.ts` runs the smoke suite
5. HTML report, JUnit XML, screenshots, and traces are uploaded as artifacts
6. PR is blocked if any smoke test fails

---

## 9. Automation ROI Estimate

| Activity | Manual Time | Automated Time | Saving per Run |
|---|---|---|---|
| Smoke regression (14 tests) | ~45 min | ~4 min | 41 min |
| Auth suite (19 tests) | ~60 min | ~6 min | 54 min |
| Cart suite (7 tests) | ~20 min | ~3 min | 17 min |
| **Per release cycle** | **~2.5 hours** | **~13 min** | **~2h 17min** |

At weekly releases, this suite saves approximately **9 hours of manual regression effort per month**.
