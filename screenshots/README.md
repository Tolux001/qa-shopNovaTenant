# Screenshots & Evidence

This directory stores visual evidence captured during QA testing activities.

---

## Directory Structure

```
screenshots/
├── bugs/             Evidence for reported defects (BUG-001 to BUG-007)
├── test-results/     Manual test execution evidence
└── automation/       Playwright report screenshots and failure captures
```

---

## bugs/

Screenshots documenting the defects reported in `bug-reports/`. Each image is
named to match its bug ID.

| Filename | Bug | Description |
|---|---|---|
| `BUG-001-env-exposed-keys.png` | BUG-001 | Screenshot of .env with live keys visible (redacted for this portfolio — see bug report for variable names) |
| `BUG-002-edit-button-no-action.png` | BUG-002 | Admin products table — edit button clicked, no dialog appeared |
| `BUG-003-invoice-button-stub.png` | BUG-003 | Order detail page — Download Invoice button present but nothing happens on click |
| `BUG-004-payment-breakdown-wrong.png` | BUG-004 | Order detail payment summary showing incorrect line items (Tax: ₦4,340 instead of ₦750) |
| `BUG-005-hardcoded-reviews.png` | BUG-005 | Product detail reviews tab — same "127 reviews" and same two reviewers on every product |
| `BUG-006-google-button-disabled.png` | BUG-006 | Login page — "Continue with Google" button visible but disabled |
| `BUG-007-tax-label-mismatch.png` | BUG-007 | Cart shows "Tax (1.5%)" vs Checkout shows "Tax (1%)" side-by-side |

> **To add evidence:** Run the application locally, reproduce the defect, capture a screenshot, and save it here with the filename above. Annotate with a red box or arrow using any image editor to highlight the specific issue.

---

## test-results/

Evidence from manual test execution. One screenshot per test case where visual
confirmation adds value beyond a pass/fail status.

| Filename | Test Case | Description |
|---|---|---|
| `TC-AUTH-001-login-success.png` | TC-AUTH-001 | Products page after successful login with success toast visible |
| `TC-AUTH-004-email-required-error.png` | TC-AUTH-004 | Login form — "Email is required" inline error |
| `TC-AUTH-007-google-disabled.png` | TC-AUTH-007 | Google button in disabled state on login page |
| `TC-FUNC-001-products-grid.png` | TC-FUNC-001 | Full products page with grid and search bar visible |
| `TC-FUNC-004-category-filter.png` | TC-FUNC-004 | "Category: Gown" active filter badge + filtered results |
| `TC-FUNC-010-cart-totals.png` | TC-FUNC-010 | Cart order summary with subtotal, tax (1.5%), delivery, and total |
| `TC-FUNC-011-free-delivery.png` | TC-FUNC-011 | "🎉 You qualify for free delivery!" banner in cart |
| `TC-FUNC-016-pay-button-disabled.png` | TC-FUNC-016 | Checkout page with empty fields and disabled Pay button |
| `TC-FUNC-021-cancel-order.png` | TC-FUNC-021 | Order detail — "Cancel Order" button and cancellation success toast |
| `TC-FUNC-028-admin-add-product.png` | TC-FUNC-028 | Admin add product dialog with all fields filled |
| `TC-FUNC-030-edit-button-fail.png` | TC-FUNC-030 | Edit button clicked — no dialog, nothing happened (FAILED) |
| `TC-FUNC-031-status-update.png` | TC-FUNC-031 | Admin order dropdown changing status to "Processing" |
| `TC-NEG-002-sql-injection.png` | TC-NEG-002 | SQL injection in email — Zod error shown, no Firebase call |
| `TC-REG-013-logout.png` | TC-REG-013 | After logout — navbar shows "Sign In", session cleared |

> **Convention:** Save screenshots as PNG at full browser width. Name them exactly as listed above. Do not include personal data or real API keys in any screenshot.

---

## automation/

Screenshots generated automatically by Playwright on test failure, and exports
from the Playwright HTML report.

| Filename | Description |
|---|---|
| `playwright-report-overview.png` | Top-level Playwright HTML report showing all suites and pass rates |
| `playwright-smoke-all-pass.png` | Smoke suite results — 14/14 passing |
| `playwright-auth-suite-results.png` | Auth suite results — individual test timings |
| `playwright-failure-example.png` | Example of a Playwright failure screenshot with full page capture and error message |
| `playwright-trace-viewer.png` | Playwright trace viewer showing network requests, DOM snapshots, and action timeline |

> **Playwright generates screenshots automatically** on test failure into `qa/automation/playwright/test-results/`. Copy relevant ones here after a test run. The HTML report is generated at `playwright-report/index.html` — export a screenshot of the overview page.

---

## Adding Screenshots

When running tests and capturing evidence:

1. **Bugs:** Reproduce → screenshot → save to `screenshots/bugs/BUG-XXX-description.png`
2. **Test results:** Execute → screenshot key moment → save to `screenshots/test-results/TC-XXX-description.png`
3. **Playwright:** After `npx playwright test` → copy failure screenshots from `playwright/test-results/` → save annotated versions to `screenshots/automation/`
4. **Annotations:** Use a free tool (Greenshot, Snagit, ShareX, or browser DevTools) to add red boxes/arrows highlighting the specific element under test

---

## Screenshot Standards

- Format: PNG preferred, JPEG acceptable for large screenshots
- Resolution: Full browser width (minimum 1280px)
- Annotation: Red rectangle or arrow pointing to the evidence element
- Privacy: Blur or redact any real customer data, email addresses, or API keys before saving
- Naming: Use the exact filename from the tables above for traceability
