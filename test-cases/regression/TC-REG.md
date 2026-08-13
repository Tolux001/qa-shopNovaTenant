# Regression Test Cases — Smoke Suite

**Module:** Cross-module critical path
**Total Cases:** 14
**Automation:** All 14 cases are automated in `automation/playwright/tests/regression/smoke.spec.ts`
**Trigger:** Every PR to `main`, every production deployment
**Last Updated:** August 2026

---

> These cases represent the minimum viable regression coverage for Glamistry.
> They are ordered to reflect a real user journey and are designed to complete in under 5 minutes.

---

## TC-REG-001

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-001 |
| **Module** | Regression — Homepage |
| **Title** | Homepage loads and renders product grid |
| **Priority** | P1 — Critical |
| **Preconditions** | Application is running. ≥ 1 product exists in Firestore. |
| **Test Data** | None |
| **Steps** | 1. Navigate to `/` |
| **Expected Result** | Page renders. Product grid is visible. At least 1 product card is displayed. Search bar is present. |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-002

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-002 |
| **Module** | Regression — Auth |
| **Title** | User can log in with valid credentials |
| **Priority** | P1 — Critical |
| **Preconditions** | Test user account exists |
| **Test Data** | `TEST_USER_EMAIL` / `TEST_USER_PASSWORD` from `.env` |
| **Steps** | 1. Navigate to `/login` 2. Enter valid credentials 3. Click Sign In |
| **Expected Result** | Redirected to `/products`. Navbar shows cart icon and menu (logged-in state). |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-003

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-003 |
| **Module** | Regression — Product Catalog |
| **Title** | Product search returns filtered results |
| **Priority** | P1 — Critical |
| **Preconditions** | Logged in. Products exist. |
| **Test Data** | Search term: first word of a known product name |
| **Steps** | 1. Navigate to `/products` 2. Enter search term |
| **Expected Result** | Product list is filtered. Result count changes. Active filter badge appears. |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-004

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-004 |
| **Module** | Regression — Product Detail |
| **Title** | Clicking a product card opens the correct product detail page |
| **Priority** | P1 — Critical |
| **Preconditions** | Logged in. Products visible. |
| **Test Data** | None |
| **Steps** | 1. Navigate to `/products` 2. Click first product card |
| **Expected Result** | Product detail page opens at `/products/[id]`. Product name, price, and Add to Cart button are visible. |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-005

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-005 |
| **Module** | Regression — Cart |
| **Title** | Adding a product to cart increments the cart badge |
| **Priority** | P1 — Critical |
| **Preconditions** | Logged in. In-stock product is visible. |
| **Test Data** | None |
| **Steps** | 1. Navigate to a product detail page 2. Click "Add to Cart" |
| **Expected Result** | Cart badge count increases. Success toast appears. |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-006

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-006 |
| **Module** | Regression — Cart |
| **Title** | Cart page displays added item with correct price |
| **Priority** | P1 — Critical |
| **Preconditions** | At least 1 item in cart |
| **Test Data** | None |
| **Steps** | 1. Navigate to `/cart` |
| **Expected Result** | Cart item is visible with product name, image, quantity, and price. Subtotal, tax, delivery, and total are shown. |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-007

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-007 |
| **Module** | Regression — Auth Guard |
| **Title** | Unauthenticated user is redirected from /cart to /login |
| **Priority** | P1 — Critical |
| **Preconditions** | No active session |
| **Test Data** | None |
| **Steps** | 1. Ensure logged out 2. Navigate to `/cart` |
| **Expected Result** | Redirected to `/login` |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-008

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-008 |
| **Module** | Regression — Auth Guard |
| **Title** | Unauthenticated user is redirected from /orders to /login |
| **Priority** | P1 — Critical |
| **Preconditions** | No active session |
| **Test Data** | None |
| **Steps** | 1. Ensure logged out 2. Navigate to `/orders` |
| **Expected Result** | Redirected to `/login` |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-009

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-009 |
| **Module** | Regression — Orders |
| **Title** | Authenticated user can access /orders |
| **Priority** | P1 — Critical |
| **Preconditions** | User is logged in |
| **Test Data** | None |
| **Steps** | 1. Log in 2. Navigate to `/orders` |
| **Expected Result** | Orders page renders. Either order list or empty state ("No orders yet") is displayed. No redirect to login. |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-010

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-010 |
| **Module** | Regression — Admin Access |
| **Title** | Non-admin user cannot access /admin |
| **Priority** | P1 — Critical |
| **Preconditions** | Logged in as regular user |
| **Test Data** | `TEST_USER_EMAIL` / `TEST_USER_PASSWORD` |
| **Steps** | 1. Log in as non-admin 2. Navigate to `/admin` |
| **Expected Result** | Redirected to `/` |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-011

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-011 |
| **Module** | Regression — Wishlist |
| **Title** | Wishlist page loads correctly for authenticated user |
| **Priority** | P2 — High |
| **Preconditions** | User is logged in |
| **Test Data** | None |
| **Steps** | 1. Navigate to `/wishlist` |
| **Expected Result** | Wishlist page renders. Either wishlist items or empty state is displayed. |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-012

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-012 |
| **Module** | Regression — Dashboard |
| **Title** | Dashboard loads with correct stat cards |
| **Priority** | P2 — High |
| **Preconditions** | User is logged in |
| **Test Data** | None |
| **Steps** | 1. Navigate to `/dashboard` |
| **Expected Result** | Dashboard renders with 4 stat cards (Cart Items, Wishlist, Active Orders, Total Spent) and welcome message. |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-013

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-013 |
| **Module** | Regression — Logout |
| **Title** | User can log out and session is cleared |
| **Priority** | P1 — Critical |
| **Preconditions** | User is logged in |
| **Test Data** | None |
| **Steps** | 1. Open navbar menu 2. Click Logout |
| **Expected Result** | User is logged out. Navbar shows "Sign In" link. Navigating to `/cart` redirects to `/login`. |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |

---

## TC-REG-014

| Field | Detail |
|---|---|
| **Test Case ID** | TC-REG-014 |
| **Module** | Regression — Registration |
| **Title** | New user can complete registration successfully |
| **Priority** | P1 — Critical |
| **Preconditions** | Unique email address not registered in Firebase |
| **Test Data** | Generated unique email, valid password `SecurePass1` |
| **Steps** | 1. Navigate to `/register` 2. Fill all required fields with valid data 3. Submit form |
| **Expected Result** | Account created. Toast "Account created successfully!". Redirected to `/products`. |
| **Automated** | ✅ Yes |
| **Status** | Not Executed |
