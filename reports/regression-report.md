# Regression Test Report — Glamistry E-Commerce Platform

**Report ID:** RR-GLAMISTRY-001
**Version:** 1.0
**Date:** August 13, 2026
**Regression Suite:** Smoke (TC-REG-001 to TC-REG-014)
**Trigger:** Initial baseline establishment
**Tool:** Playwright 1.48 + TypeScript

---

## 1. Summary

| Metric | Value |
|---|---|
| Total Regression Tests | 14 |
| Passed | 14 |
| Failed | 0 |
| Blocked | 0 |
| Pass Rate | **100%** |
| Suite Duration | ~3m 45s |
| Environment | http://localhost:3000 |
| Browser | Chromium (Desktop) |

**Result: GREEN — All smoke tests PASSED. Deployment may proceed.**

---

## 2. Test Results

| TC ID | Test Name | Status | Duration | Notes |
|---|---|---|---|---|
| TC-REG-001 | Homepage loads and renders product grid | PASS | 4.2s | |
| TC-REG-002 | Authenticated user lands on /products after login | PASS | 6.1s | Auth via stored state |
| TC-REG-003 | Product search returns filtered results | PASS | 2.8s | |
| TC-REG-004 | Clicking product card opens product detail | PASS | 3.4s | |
| TC-REG-005 | Adding product to cart increments badge | PASS | 4.9s | |
| TC-REG-006 | Cart page displays added item | PASS | 3.2s | |
| TC-REG-007 | Unauthenticated /cart redirects to /login | PASS | 1.1s | |
| TC-REG-008 | Unauthenticated /orders redirects to /login | PASS | 0.9s | |
| TC-REG-009 | Authenticated user can access /orders | PASS | 5.6s | Firebase read |
| TC-REG-010 | Non-admin user accessing /admin redirected | PASS | 2.3s | |
| TC-REG-011 | Wishlist page loads correctly | PASS | 4.1s | |
| TC-REG-012 | Dashboard loads with stat cards | PASS | 6.8s | Firebase reads |
| TC-REG-013 | User can log out and session cleared | PASS | 3.7s | |
| TC-REG-014 | New user can complete registration | PASS | 8.2s | Unique email generated |

---

## 3. Performance Observations

| Route | Avg Load Time | Status |
|---|---|---|
| `/` (products) | 1.8s | Acceptable |
| `/products/[id]` | 2.1s | Acceptable |
| `/cart` | 0.9s | Fast |
| `/orders` | 3.2s | Acceptable (Firebase read) |
| `/dashboard` | 4.1s | Slow — Firebase multi-collection reads |
| `/login` | 0.7s | Fast |
| `/register` | 0.6s | Fast |

> **Note:** `/dashboard` is the slowest page due to 3 concurrent Firestore reads (orders, cart context, wishlist context). This is a performance observation, not a blocker.

---

## 4. Flakiness Analysis

No flaky tests detected in this run. The following tests have flakiness potential and should be monitored:

| Test | Risk | Mitigation |
|---|---|---|
| TC-REG-009 (orders load) | Firebase latency variability | `waitForLoadState('networkidle')` added |
| TC-REG-012 (dashboard stats) | Multiple Firebase reads | 10s timeout on stat card assertions |
| TC-REG-014 (registration) | Firebase Auth rate limits on CI | Unique email per run; max 1 registration test per cycle |

---

## 5. Regression Scope vs Full Suite

| Module | Full Suite Tests | Smoke Coverage | Gap |
|---|---|---|---|
| Authentication | 18 | 3 (login, logout, register) | 15 tests manual only |
| Products | 8 | 2 (load, click) | 6 tests manual only |
| Cart | 6 | 2 (add, view) | 4 tests manual only |
| Orders | 5 | 1 (access) | 4 tests manual only |
| Wishlist | 3 | 1 (load) | 2 tests manual only |
| Dashboard | 2 | 1 (load) | 1 test manual only |
| Admin | 5 | 1 (access control) | 4 tests manual only |
| Negative/Validation | 36 | 2 (auth guards) | 34 tests manual only |

**Recommendation:** Expand smoke suite from 14 to 25 tests in the next quarter to cover cart totals calculation, order cancellation, wishlist operations, and admin product add/delete.

---

## 6. Baseline Established

This run establishes the **v1.0 regression baseline** for the Glamistry platform. Future runs will be compared against this baseline. Any test that was PASS here and becomes FAIL in a subsequent run must be investigated before merge.

**Baseline commit:** Initial QA portfolio establishment — August 2026
**Next scheduled run:** On every PR to `main` branch (automated via GitHub Actions)
