# Risk Assessment — Glamistry E-Commerce Platform

**Document ID:** TS-RISK-001
**Version:** 1.0
**Date:** August 2026

---

## Risk Register

Likelihood: **High (3) / Medium (2) / Low (1)**
Impact: **High (3) / Medium (2) / Low (1)**
Risk Score = Likelihood × Impact (1–9)

---

## Technical Risks

| ID | Risk | Likelihood | Impact | Score | Mitigation |
|---|---|---|---|---|---|
| RISK-001 | Live Paystack secret key and Resend API key are committed to the `.env` file. These may be exposed if the repository is made public. | High (3) | High (3) | **9** | Rotate keys immediately. Move to environment variables in hosting platform. Add `.env` to `.gitignore`. See BUG-001. |
| RISK-002 | Paystack end-to-end payment flow cannot be fully tested without real card credentials or a Paystack test sandbox. | High (3) | High (3) | **9** | Use Paystack test keys in a dedicated test environment. Mock the `initializePayment` hook in automation tests. Document limitations in test plan. |
| RISK-003 | No unit tests exist in the codebase. All quality assurance relies on integration and E2E tests, making regression detection slower. | High (3) | Medium (2) | **6** | Establish E2E regression suite. Recommend unit test adoption (Vitest/Jest) for business logic (cart calculations, order utils, validation). |
| RISK-004 | Firebase Firestore reads during tests consume quota and may be rate-limited under parallel test execution. | Medium (2) | Medium (2) | **4** | Limit Playwright workers to 2. Use test-specific Firebase project. Seed minimal required data. |
| RISK-005 | The product detail page renders hardcoded review data (127 reviews, 4-star rating) that is not connected to a real review system. If a review system is later added, existing tests will break. | Low (1) | Medium (2) | **2** | Document as known limitation (BUG-005). Test review section as static content only. |
| RISK-006 | Admin route protection depends on Firestore `role` field on the user document. If a user document is missing this field, the admin check (`userData?.role !== "admin"`) redirects to home silently. | Medium (2) | High (3) | **6** | Include test for a logged-in user without the `role` field attempting to access `/admin`. Verify redirect occurs. |
| RISK-007 | Cart state is managed via React context (in-memory). Cart is not persisted to Firestore — if the page is refreshed mid-checkout, the cart may be lost. | Medium (2) | High (3) | **6** | Test cart persistence across page reload. Document as a UX risk. |
| RISK-008 | The `isFormValid()` check in checkout only trims and checks presence of required fields — it does not validate phone format or address correctness. Invalid phone numbers will pass validation. | Medium (2) | Medium (2) | **4** | Add negative test cases with invalid phone formats in the checkout form. Document as a medium-priority improvement. |
| RISK-009 | Order detail payment breakdown uses hardcoded percentage approximations (85% subtotal, 8% tax, 7% delivery) instead of the actual stored values. Totals will display incorrectly. | High (3) | High (3) | **9** | Documented as BUG-004. Test cases verify actual vs expected breakdown. Recommend fix to store itemised amounts in Firestore order document. |
| RISK-010 | The "Edit Product" button in the admin products table renders but has no `onClick` handler or dialog. Clicking it does nothing. | High (3) | High (3) | **9** | Documented as BUG-002. Blocked test cases for edit product functionality until fix is deployed. |
| RISK-011 | "Download Invoice" button on the order detail page has no implementation. Clicking it does nothing. | High (3) | Medium (2) | **6** | Documented as BUG-003. Test case marked as blocked. |
| RISK-012 | Google OAuth button is rendered but `disabled` — it shows in the UI but never works. Users may attempt to click it and receive no feedback. | Medium (2) | Low (1) | **2** | Documented as BUG-006. Test that button is present but disabled. UX recommendation: hide the button or show a tooltip. |

---

## Process Risks

| ID | Risk | Likelihood | Impact | Score | Mitigation |
|---|---|---|---|---|---|
| RISK-013 | Admin test account setup requires manual Firestore role assignment. If the test environment is reset, this setup must be repeated. | High (3) | Medium (2) | **6** | Document the setup procedure in `automation/playwright/README.md`. Consider a seeding script. |
| RISK-014 | Tests depend on pre-seeded product data in Firestore. If products are deleted, product-related tests will fail. | Medium (2) | High (3) | **6** | Create a seed script. Document minimum required data (≥ 3 products). |
| RISK-015 | Email delivery tests cannot verify actual email receipt without a real inbox or test mailbox service. | Medium (2) | Low (1) | **2** | Test API endpoint response only (status 200, `success: true`). Do not assert inbox content in automation. |
| RISK-016 | The application is deployed to Vercel with live Paystack keys. Any test that accidentally triggers a real payment will charge a real card. | Low (1) | High (3) | **3** | Only run Paystack integration tests against Paystack test keys on a local/staging environment. Never run payment automation against production. |

---

## Security Risks

| ID | Risk | Severity | Status |
|---|---|---|---|
| SEC-001 | `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` (live) exposed in committed `.env` | Critical | Open — see BUG-001 |
| SEC-002 | `PAYSTACK_SECRET_KEY` (live) exposed in committed `.env` | Critical | Open — see BUG-001 |
| SEC-003 | `RESEND_API_KEY` exposed in committed `.env` | Critical | Open — see BUG-001 |
| SEC-004 | Firebase public config keys exposed — `NEXT_PUBLIC_FIREBASE_API_KEY`, etc. | Medium | Expected for client-side Firebase; mitigated by Firebase Security Rules |
| SEC-005 | No CSRF protection on Next.js API routes (`/api/verify-payment`, `/api/send-email`) | Medium | Observation — Next.js App Router does not add CSRF headers by default |
| SEC-006 | `/api/send-email` has no authentication — any caller can trigger emails to any address | High | Observation — potential for email abuse. Should add auth token or rate limiting |

---

## Risk Summary

| Score | Count | Action Required |
|---|---|---|
| 9 (Critical) | 4 | Immediate action before release |
| 6 (High) | 5 | Address in current sprint |
| 4 (Medium) | 2 | Plan in next sprint |
| 2 (Low) | 3 | Monitor |
| 1 (Low) | 0 | — |

---

## Recommended Immediate Actions

1. **Rotate all exposed keys** (Paystack live, Resend) and store them as platform environment variables (Vercel dashboard), never in committed files.
2. **Switch to Paystack test keys** for all development and testing environments.
3. **Add authentication** to the `/api/send-email` endpoint to prevent abuse.
4. **Implement the Edit Product functionality** — it is the primary admin product management action.
5. **Fix the order detail payment breakdown** to use actual stored values rather than approximations.
