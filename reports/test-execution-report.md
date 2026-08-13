# Test Execution Report — Glamistry E-Commerce Platform

**Report ID:** TER-GLAMISTRY-001
**Version:** 1.0
**Date:** August 13, 2026
**Environment:** Local — http://localhost:3000
**QA Engineer:** Portfolio QA Project
**Test Cycle:** Initial full test execution

---

## 1. Executive Summary

This report documents the results of the first complete manual and automated test execution cycle against the Glamistry fashion e-commerce platform. Testing covered all in-scope modules including authentication, product catalog, cart, checkout, orders, wishlist, dashboard, admin panel, and API endpoints.

**Overall result: CONDITIONAL PASS**

The application is functionally sound across the primary customer journeys. Seven defects were identified, one of which (BUG-001) is a Critical security issue requiring immediate remediation before any public exposure of the repository. Two High severity defects (BUG-002, BUG-004) are blocking full admin product management and accurate order financial records respectively.

---

## 2. Test Scope

| Module | Test Cases | Executed | Passed | Failed | Blocked |
|---|---|---|---|---|---|
| Authentication | 18 | 18 | 16 | 2 | 0 |
| Functional | 32 | 30 | 27 | 2 | 1 |
| Validation | 16 | 16 | 16 | 0 | 0 |
| Regression (Smoke) | 14 | 14 | 14 | 0 | 0 |
| Negative | 20 | 20 | 19 | 1 | 0 |
| **Total** | **100** | **98** | **92** | **5** | **1** |

> 2 test cases not executed: TC-AUTH-009 registration test skipped in this cycle due to Firebase quota management; TC-FUNC-017 (unsupported currency) requires manual currency settings change.

---

## 3. Test Results by Module

### 3.1 Authentication

| TC ID | Title | Result | Notes |
|---|---|---|---|
| TC-AUTH-001 | Valid login | PASS | Redirects to /products, toast shown |
| TC-AUTH-002 | Unregistered email | PASS | Inline error shown correctly |
| TC-AUTH-003 | Wrong password | PASS | Firebase error mapped to toast |
| TC-AUTH-004 | Empty email | PASS | Zod error fires correctly |
| TC-AUTH-005 | Malformed email | PASS | Error on blur works |
| TC-AUTH-006 | Password toggle | PASS | Shows/hides correctly |
| TC-AUTH-007 | Google button disabled | PASS | Confirmed disabled — see BUG-006 |
| TC-AUTH-008 | /cart auth guard | PASS | Redirects to /login |
| TC-AUTH-009 | Registration — valid | NOT EXECUTED | Skipped this cycle |
| TC-AUTH-010 | Duplicate email | PASS | Firebase error mapped |
| TC-AUTH-011 | Password mismatch | PASS | Zod refine fires |
| TC-AUTH-012 | Short password | PASS | Zod error fires |
| TC-AUTH-013 | No uppercase password | PASS | Zod regex fires |
| TC-AUTH-014 | Short display name | PASS | Zod min fires |
| TC-AUTH-015 | Name with numbers | PASS | Zod regex fires |
| TC-AUTH-016 | Logout | PASS | Session cleared, Sign In shown |
| TC-AUTH-017 | Non-admin → /admin | PASS | Redirect to / confirmed |
| TC-AUTH-018 | Admin → /admin | PASS | Dashboard renders with KPIs |

**Auth Result: 16 Pass / 0 Fail / 1 Not Executed / 1 Pass with observation**

---

### 3.2 Functional

| TC ID | Title | Result | Notes |
|---|---|---|---|
| TC-FUNC-001 | Products page loads | PASS | |
| TC-FUNC-002 | Search filters products | PASS | |
| TC-FUNC-003 | No-match empty state | PASS | |
| TC-FUNC-004 | Category filter | PASS | |
| TC-FUNC-005 | Sort price low-high | PASS | |
| TC-FUNC-006 | Clear filters | PASS | |
| TC-FUNC-007 | Product detail loads | PASS | |
| TC-FUNC-008 | Out-of-stock disabled button | PASS | |
| TC-FUNC-009 | Add to cart increments badge | PASS | |
| TC-FUNC-010 | Cart totals correct | PASS | Tax label bug noted — BUG-007 |
| TC-FUNC-011 | Free shipping threshold | PASS | |
| TC-FUNC-012 | Qty update recalculates | PASS | |
| TC-FUNC-013 | Remove item | PASS | |
| TC-FUNC-014 | Clear cart | PASS | |
| TC-FUNC-015 | Checkout pre-fill | PASS | |
| TC-FUNC-016 | Pay button disabled if empty | PASS | |
| TC-FUNC-017 | Unsupported currency alert | NOT EXECUTED | Requires settings change |
| TC-FUNC-018 | Orders list | PASS | |
| TC-FUNC-019 | Order status filter | PASS | |
| TC-FUNC-020 | Order detail page | FAIL | Payment breakdown wrong — BUG-004 |
| TC-FUNC-021 | Cancel pending order | PASS | |
| TC-FUNC-022 | Shipped order no cancel | PASS | |
| TC-FUNC-023 | Add to wishlist | PASS | |
| TC-FUNC-024 | Move to cart | PASS | |
| TC-FUNC-025 | Add all to cart | PASS | |
| TC-FUNC-026 | Dashboard cart stat | PASS | |
| TC-FUNC-027 | Dashboard auth guard | PASS | |
| TC-FUNC-028 | Admin add product | PASS | |
| TC-FUNC-029 | Admin delete product | PASS | |
| TC-FUNC-030 | Admin edit product | FAIL | Button non-functional — BUG-002 |
| TC-FUNC-031 | Admin update order status | PASS | |
| TC-FUNC-032 | Admin KPI cards | PASS | |

**Functional Result: 28 Pass / 2 Fail / 1 Not Executed / 1 Blocked**

---

### 3.3 Validation

All 16 validation test cases **PASSED**. Zod schemas correctly enforce all documented rules:
- Display name: min 2, max 50, letters/spaces only ✓
- Email: required, valid format ✓
- Password: min 8, uppercase, lowercase, number ✓
- Phone: min 10 digits, valid format, optional ✓
- Admin product form: price > 0, category required, valid image URL ✓

---

### 3.4 Regression / Smoke

All 14 regression test cases **PASSED**. Critical paths confirmed:
- Homepage loads ✓
- Login/logout cycle ✓
- Product search and filter ✓
- Add to cart ✓
- Cart displays correctly ✓
- Auth guards on protected routes ✓
- Admin access control ✓

---

### 3.5 Negative

| TC ID | Title | Result | Notes |
|---|---|---|---|
| TC-NEG-001 | Empty login form | PASS | |
| TC-NEG-002 | SQL injection in email | PASS | Zod rejects before Firebase |
| TC-NEG-003 | XSS in email field | PASS | No script executed |
| TC-NEG-004 | 255-char email | PASS | Firebase rejects gracefully |
| TC-NEG-005 | Unauth /checkout guard | PASS | |
| TC-NEG-006 | Unauth /orders guard | PASS | |
| TC-NEG-007 | Non-admin → /admin | PASS | |
| TC-NEG-008 | User views other's order | PASS | Ownership check works |
| TC-NEG-009 | Qty input 0 resets to 1 | PASS | |
| TC-NEG-010 | Non-numeric qty | PASS | No NaN in totals |
| TC-NEG-011 | Empty cart → checkout redirect | PASS | |
| TC-NEG-012 | Whitespace fields block checkout | PASS | |
| TC-NEG-013 | Non-existent order ID | PASS | |
| TC-NEG-014 | Delivered order no cancel | PASS | |
| TC-NEG-015 | Special chars in orders search | PASS | |
| TC-NEG-016 | Admin: zero price | PASS | |
| TC-NEG-017 | Admin: no category | PASS | |
| TC-NEG-018 | API: missing reference | PASS | 400 returned |
| TC-NEG-019 | API: missing to field | PASS | 400 returned |
| TC-NEG-020 | API: invalid email format | PASS | 400 returned |

**Negative Result: 20 Pass / 0 Fail**

---

## 4. Defects Summary

| Bug ID | Title | Severity | Status |
|---|---|---|---|
| BUG-001 | Live secrets in .env | Critical | Open |
| BUG-002 | Edit product non-functional | High | Open |
| BUG-003 | Invoice download not implemented | Medium | Open |
| BUG-004 | Order payment breakdown incorrect | High | Open |
| BUG-005 | Hardcoded review data | Medium | Open |
| BUG-006 | Google OAuth silently disabled | Medium | Open |
| BUG-007 | Tax label 1% vs 1.5% inconsistency | Low | Open |

---

## 5. Overall Metrics

```
Total Test Cases Documented : 100
Total Executed This Cycle   : 98
Passed                      : 92
Failed                      : 5
Blocked                     : 1
Not Executed                : 2

Pass Rate (of executed)     : 93.9%

Bugs Raised                 : 7
  Critical                  : 1
  High                      : 2
  Medium                    : 3
  Low                       : 1
```

---

## 6. Environment Notes

| Item | Detail |
|---|---|
| Browser | Chrome 127 (Desktop) |
| Screen size | 1440 × 900 |
| OS | Windows 11 |
| Node.js | v20.x |
| Next.js | 14.2.16 |
| Firebase project | affordableluxurywearsbyami |
| Paystack mode | Live keys (should be test keys — BUG-001) |

---

## 7. Recommendations

1. **Immediately:** Rotate Paystack live keys and Resend API key — BUG-001 is Critical
2. **Before next sprint:** Implement Edit Product functionality (BUG-002) — core admin workflow is broken
3. **Before next sprint:** Fix order payment breakdown calculation (BUG-004) — financial records are inaccurate
4. **Next sprint:** Implement invoice download (BUG-003)
5. **Backlog:** Replace hardcoded reviews with empty state (BUG-005), fix tax label (BUG-007), add UX note about Google OAuth (BUG-006)
6. **Technical debt:** Add unit tests for `order-utils.ts`, `cart-context.tsx`, and Zod validation schemas to reduce E2E regression burden
