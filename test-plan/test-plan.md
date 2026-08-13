# Test Plan — Glamistry E-Commerce Platform

**Document ID:** TP-GLAMISTRY-001
**Version:** 1.0
**Status:** Approved
**Author:** QA Engineering
**Date:** August 2026

---

## 1. Objective

This test plan defines the strategy, scope, approach, and resources required to verify that the Glamistry e-commerce application meets its functional and non-functional requirements before and after deployment.

The goal is to ensure:
- All user-facing features work correctly for both customer (`user`) and `admin` roles
- The Paystack payment integration reliably creates orders upon successful payment
- All form inputs are properly validated and sanitised
- The application handles failure scenarios (invalid credentials, network errors, empty states) gracefully
- Critical user journeys are covered by automated regression tests
- API endpoints return correct responses for valid and invalid inputs
- The system performs acceptably under expected load

---

## 2. Scope

### 2.1 In Scope

| Module | Coverage |
|---|---|
| Authentication | Registration, email/password login, logout, session persistence, auth guards |
| Product Catalog | Product listing, search, category filter, sort, product detail page |
| Shopping Cart | Add to cart, update quantity (increment/decrement/manual input), remove item, clear cart, subtotal/tax/shipping calculation |
| Checkout | Shipping address form, form validation, Paystack payment initialisation, payment verification flow, order creation |
| Order Management | Order listing, search/filter by status, order detail, tracking timeline, order cancellation |
| Wishlist | Add product, remove product, move to cart, add all to cart, empty state |
| User Dashboard | Stats display (cart items, wishlist count, active orders, total spent), recent orders, navigation |
| Account Settings | Profile update (display name, phone), currency selector, email preferences |
| Admin — Dashboard | KPI cards (users, products, orders, revenue), low-stock alerts, recent orders |
| Admin — Products | Add product (all fields), delete product, product table listing |
| Admin — Orders | Order listing, status update via dropdown |
| Admin — Access Control | Role-based route protection |
| API: /api/verify-payment | POST — valid reference, missing reference, server key missing, error response |
| API: /api/send-email | POST — all 4 email types, missing fields, invalid email format, unsupported type |
| Validation | All Zod-defined validation rules for login and registration forms |
| Negative Scenarios | Invalid inputs, unauthorized access, duplicate registrations, empty cart checkout |

### 2.2 Out of Scope

- Firebase infrastructure, security rules, or Firestore indexing configuration
- Paystack payment gateway internals (card processing, bank transfer flows)
- Resend email delivery infrastructure
- Admin Analytics, Reports, and Shipping pages (these are navigation stubs with no implemented business logic)
- Google OAuth flow (disabled in production build)
- Native mobile application (application is web-only)
- Accessibility (WCAG) audit — requires dedicated manual testing with assistive technologies

---

## 3. Test Environment

### 3.1 Application Environments

| Environment | URL | Purpose |
|---|---|---|
| Local Development | http://localhost:3000 | Primary test environment for automation |
| Production | https://affordableluxurywearsbyami.vercel.app | Smoke tests and exploratory testing |

### 3.2 Required Test Accounts

| Role | Account Type | Notes |
|---|---|---|
| Customer (user) | Dedicated test Firebase account | Must be pre-created before automation runs |
| Admin | Dedicated test Firebase account with `role: "admin"` in Firestore | Must have admin role set in Firestore users collection |

> All test accounts must be created in the Firebase project dedicated to testing. Do not use production user accounts.

### 3.3 Browser Matrix

| Browser | Version | Priority |
|---|---|---|
| Chrome | Latest | P1 |
| Firefox | Latest | P1 |
| Edge | Latest | P2 |
| Safari | Latest (macOS) | P2 |
| Chrome Mobile | Latest (Android) | P2 |

### 3.4 Viewport Sizes

| Profile | Width |
|---|---|
| Mobile | 375px |
| Tablet | 768px |
| Desktop | 1280px |

### 3.5 Test Data

| Data Type | Source |
|---|---|
| Products | Pre-seeded Firestore `products` collection |
| Orders | Generated during test execution via checkout flow |
| Users | Pre-created Firebase Auth accounts |
| Email addresses | Mailinator or dedicated test mailboxes |

---

## 4. Test Types

| Type | Tool | Approach |
|---|---|---|
| Functional | Manual + Playwright | Test case execution |
| Regression | Playwright | Automated suite, run on every PR |
| Smoke | Playwright | 6-test critical path, run on every deploy |
| Negative | Manual + Playwright | Invalid input and boundary tests |
| Validation | Manual + Playwright | Form field validation rules |
| API | Postman / Newman | Collection-based, assertions on status + body |
| Performance | k6 | Smoke, load, and stress scenarios |
| Exploratory | Manual | Session-based, high-risk areas |
| Cross-browser | Manual | BrowserStack or local multi-browser |
| Responsive | Manual | DevTools device emulation |

---

## 5. Test Approach

### 5.1 Risk-Based Prioritisation

Testing effort is concentrated on:
1. **Critical path:** registration → login → browse → add to cart → checkout → pay → order confirmation
2. **Payment integration:** Paystack initialisation, webhook verification, order creation atomicity
3. **Authentication and authorisation:** login/logout state, admin route protection, session persistence
4. **Data integrity:** order totals (tax 1.5%, shipping ₦3,500, free threshold ₦100,000), cart calculations

### 5.2 Test Design Techniques

- **Equivalence Partitioning (EP):** Used for password strength, email format, and phone number validation
- **Boundary Value Analysis (BVA):** Applied to display name (2/50 chars), password (8 chars min), price boundaries (₦100,000 shipping threshold), cart quantity (1 min, 10 max on detail page)
- **Decision Table Testing:** Applied to the checkout form validation (required vs optional fields, currency support matrix)
- **State Transition Testing:** Applied to order status flow (pending → confirmed → processing → shipped → out_for_delivery → delivered / cancelled)

### 5.3 Defect Classification

| Severity | Definition | Example |
|---|---|---|
| Critical | Application is unusable; data loss or security vulnerability | Exposed API keys in .env |
| High | Core feature broken; no workaround | Edit product button non-functional |
| Medium | Feature works but incorrectly; workaround exists | Invoice download stub |
| Low | Minor UI/UX issue | Hardcoded review count |

---

## 6. Entry Criteria

Testing begins when:
- [ ] Application deploys successfully to the local or staging environment
- [ ] Firebase project is accessible and test accounts are created
- [ ] At least 3 products exist in the Firestore `products` collection
- [ ] Paystack test keys are configured (for non-production testing)
- [ ] Playwright dependencies are installed and at least one browser is available
- [ ] Test data (accounts, products) is seeded

---

## 7. Exit Criteria

Testing is considered complete when:
- [ ] 100% of P1 (critical priority) test cases have been executed
- [ ] 95% of all test cases have been executed
- [ ] No open Critical severity defects remain unresolved
- [ ] No more than 1 open High severity defect without an accepted workaround
- [ ] Playwright smoke suite passes with 100% pass rate
- [ ] API test collection passes with ≥ 95% pass rate
- [ ] Test execution report is generated and reviewed

---

## 8. Risks

See `risk-assessment.md` for the complete risk register.

**Top risks:**
1. Paystack payment flow cannot be end-to-end tested without real card credentials
2. Firebase Firestore rate limits may affect test stability under parallel execution
3. Live API keys present in source code (.env) represent a critical security risk
4. Admin access requires manual Firestore role assignment — test setup is fragile

---

## 9. Assumptions

1. A working Firebase project with test data is available for testing
2. Paystack integration testing uses test API keys (not the live keys in the current `.env`)
3. The application runs on Node.js 18+ with all `npm` dependencies installed
4. Tests are executed against a locally running instance unless otherwise specified
5. Emails sent during test execution go to disposable test addresses and do not reach real users
6. The admin test account has been manually set with `role: "admin"` in Firestore

---

## 10. Dependencies

| Dependency | Owner | Risk if Unavailable |
|---|---|---|
| Firebase project | Developer | All auth and data tests blocked |
| Paystack API | Third-party | Checkout flow tests blocked |
| Resend API | Third-party | Email notification tests blocked |
| Node.js ≥ 18 | Test environment | Automation cannot run |
| Playwright browsers | QA | UI automation blocked |
| k6 | QA | Performance tests blocked |

---

## 11. Test Data Strategy

| Data Category | Strategy |
|---|---|
| User accounts | Pre-created, not generated during test runs |
| Products | Seeded via Firestore; assume ≥ 3 products exist |
| Orders | Created during test execution, cleaned up after |
| Shipping addresses | Centralised in `testData.ts`, realistic Nigerian addresses |
| Payment references | Mock references for API tests; Paystack test keys for integration |

---

## 12. Defect Management

1. Bugs are documented in `bug-reports/BUG-XXX.md`
2. Each bug is assigned a unique ID, severity, priority, and status
3. Status flow: `New → Open → In Progress → Fixed → Verified → Closed`
4. Critical bugs block the release pipeline
5. High bugs require sign-off before release unless a workaround is documented
6. All bugs link to the test case that discovered them where applicable

---

## 13. Regression Strategy

**Trigger:** Any merge to the `main` branch

**Scope:** All tests in `tests/regression/smoke.spec.ts` plus the full `tests/auth/` suite

**Tool:** Playwright via GitHub Actions

**Frequency:** On every pull request and every deployment

**Baseline:** Initial passing run established on the green build

---

## 14. Automation Strategy

| Phase | Scope | Priority |
|---|---|---|
| Phase 1 | Auth flows (login, register, logout) | P1 |
| Phase 2 | Product catalog (search, filter, sort) | P1 |
| Phase 3 | Cart operations (add, remove, quantity) | P1 |
| Phase 4 | Wishlist operations | P2 |
| Phase 5 | Dashboard auth guard and stats | P2 |
| Phase 6 | Negative and validation paths | P2 |
| Phase 7 | Admin access control | P2 |

**Selector strategy:** Prefer `role` selectors, `aria-label`, and semantic HTML. Use `data-testid` where added. Avoid CSS class-based selectors (Tailwind classes are utility-only and may change).

**Parallelism:** Playwright workers set to 2 to avoid Firestore rate limits.

**Flakiness mitigation:** Network mocking for Paystack and Firebase where possible; `waitForLoadState('networkidle')` before assertions on data-loaded pages.
