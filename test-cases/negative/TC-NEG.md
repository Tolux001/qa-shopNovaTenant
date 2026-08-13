# Negative Test Cases

**Module:** Auth, Cart, Checkout, Orders, Admin, API
**Total Cases:** 20
**Last Updated:** August 2026

---

## Authentication — Negative

---

## TC-NEG-001

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-001 |
| **Module** | Auth — Login |
| **Title** | Login with completely empty form shows errors on both fields |
| **Priority** | P1 — Critical |
| **Preconditions** | Navigate to `/login` |
| **Test Data** | Email: _(empty)_ / Password: _(empty)_ |
| **Steps** | 1. Navigate to `/login` 2. Click "Sign In" without entering any data |
| **Expected Result** | Two inline errors appear: "Email is required" under email field, "Password is required" under password field. No network request is made. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-002

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-002 |
| **Module** | Auth — Login |
| **Title** | Login with SQL injection string in email field |
| **Priority** | P2 — High |
| **Preconditions** | Navigate to `/login` |
| **Test Data** | Email: `' OR '1'='1` / Password: `anything` |
| **Steps** | 1. Enter `' OR '1'='1` in email field 2. Enter any password 3. Click "Sign In" |
| **Expected Result** | Zod email validation rejects the input: "Please enter a valid email address". No Firebase request is made. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-003

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-003 |
| **Module** | Auth — Login |
| **Title** | Login with XSS payload in email field does not execute script |
| **Priority** | P2 — High |
| **Preconditions** | Navigate to `/login` |
| **Test Data** | Email: `<script>alert('xss')</script>` |
| **Steps** | 1. Enter the XSS payload in the email field 2. Click Sign In |
| **Expected Result** | Zod validation rejects it as invalid email format. No script executes. No alert appears. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-004

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-004 |
| **Module** | Auth — Registration |
| **Title** | Register with extremely long email address (255+ characters) |
| **Priority** | P3 — Medium |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Email: 256-character string followed by `@test.com` |
| **Steps** | 1. Paste 256-character email into email field 2. Fill other fields validly 3. Submit form |
| **Expected Result** | Either Zod rejects the format, or Firebase rejects with `auth/invalid-email`. No crash. Graceful error message displayed. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-005

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-005 |
| **Module** | Auth — Access Control |
| **Title** | Unauthenticated user navigating to /checkout is redirected to /login |
| **Priority** | P1 — Critical |
| **Preconditions** | No active session |
| **Test Data** | None |
| **Steps** | 1. Ensure not logged in 2. Navigate directly to `/checkout` |
| **Expected Result** | Redirect to `/login` |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-006

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-006 |
| **Module** | Auth — Access Control |
| **Title** | Unauthenticated user navigating to /orders is redirected to /login |
| **Priority** | P1 — Critical |
| **Preconditions** | No active session |
| **Test Data** | None |
| **Steps** | 1. Ensure not logged in 2. Navigate directly to `/orders` |
| **Expected Result** | Redirect to `/login` |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-007

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-007 |
| **Module** | Auth — Access Control |
| **Title** | Regular user attempting to access /admin is redirected to home |
| **Priority** | P1 — Critical |
| **Preconditions** | Logged in as a user with `role: "user"` |
| **Test Data** | Non-admin user credentials |
| **Steps** | 1. Log in as regular user 2. Manually navigate to `/admin` |
| **Expected Result** | Redirected to `/` (home). Admin layout never renders. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-008

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-008 |
| **Module** | Auth — Access Control |
| **Title** | User cannot view another user's order detail |
| **Priority** | P1 — Critical |
| **Preconditions** | Two user accounts exist. User A has an order. User B is logged in. |
| **Test Data** | User A's order ID |
| **Steps** | 1. Log in as User B 2. Navigate to `/orders/[UserA_orderId]` |
| **Expected Result** | Error toast: "You don't have permission to view this order". Redirect to `/orders`. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## Cart — Negative

---

## TC-NEG-009

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-009 |
| **Module** | Cart |
| **Title** | Manually entering 0 in cart quantity input resets to 1 |
| **Priority** | P2 — High |
| **Preconditions** | User has item in cart |
| **Test Data** | Quantity: `0` |
| **Steps** | 1. Navigate to `/cart` 2. Click into the quantity input field 3. Clear the value and type `0` |
| **Expected Result** | Quantity is set to 1 (minimum enforced). Total updates accordingly. Item is not removed. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-010

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-010 |
| **Module** | Cart |
| **Title** | Entering non-numeric text in cart quantity input is handled gracefully |
| **Priority** | P2 — High |
| **Preconditions** | User has item in cart |
| **Test Data** | Quantity: `abc` |
| **Steps** | 1. Navigate to `/cart` 2. Type `abc` in the quantity input |
| **Expected Result** | Quantity defaults to 1. No NaN or undefined values appear in totals. No crash. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## Checkout — Negative

---

## TC-NEG-011

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-011 |
| **Module** | Checkout |
| **Title** | Attempting to checkout with empty cart redirects to /cart |
| **Priority** | P1 — Critical |
| **Preconditions** | User is logged in but cart is empty |
| **Test Data** | Empty cart |
| **Steps** | 1. Ensure cart is empty 2. Navigate to `/checkout` |
| **Expected Result** | User is redirected to `/cart` |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-012

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-012 |
| **Module** | Checkout |
| **Title** | Checkout with whitespace-only required fields is blocked |
| **Priority** | P2 — High |
| **Preconditions** | User is on `/checkout` with items in cart |
| **Test Data** | Full Name: `   ` (spaces only) |
| **Steps** | 1. Enter only spaces in the Full Name field 2. Fill other fields validly 3. Observe Pay button state |
| **Expected Result** | Pay button remains disabled (`.trim()` makes empty strings falsy in `isFormValid()`) |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## Orders — Negative

---

## TC-NEG-013

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-013 |
| **Module** | Orders |
| **Title** | Navigating to a non-existent order ID shows error |
| **Priority** | P2 — High |
| **Preconditions** | User is logged in |
| **Test Data** | Order ID: `nonexistent123456` |
| **Steps** | 1. Navigate to `/orders/nonexistent123456` |
| **Expected Result** | Error toast "Order not found". User is redirected to `/orders`. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-014

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-014 |
| **Module** | Orders |
| **Title** | Order in "delivered" status cannot be cancelled |
| **Priority** | P1 — Critical |
| **Preconditions** | User has an order with `status: "delivered"` |
| **Test Data** | Delivered order ID |
| **Steps** | 1. Navigate to the order detail page of a delivered order |
| **Expected Result** | "Cancel Order" button is NOT present on the page |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-015

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-015 |
| **Module** | Orders |
| **Title** | Search with special characters in orders search field does not crash |
| **Priority** | P3 — Medium |
| **Preconditions** | User is logged in |
| **Test Data** | Search: `!@#$%^&*()` |
| **Steps** | 1. Navigate to `/orders` 2. Enter `!@#$%^&*()` in the search field |
| **Expected Result** | "No orders found" state appears. No JavaScript error or crash. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## Admin — Negative

---

## TC-NEG-016

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-016 |
| **Module** | Admin — Products |
| **Title** | Adding a product with zero price is rejected |
| **Priority** | P2 — High |
| **Preconditions** | Logged in as admin. Add Product dialog open. |
| **Test Data** | Price: `0` |
| **Steps** | 1. Open Add Product dialog 2. Enter `0` as price 3. Click Add Product |
| **Expected Result** | Toast error: "Valid price is required". Product is not saved. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-017

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-017 |
| **Module** | Admin — Products |
| **Title** | Adding a product without selecting a category is rejected |
| **Priority** | P2 — High |
| **Preconditions** | Logged in as admin. Add Product dialog open. |
| **Test Data** | Category: _(not selected)_ |
| **Steps** | 1. Fill all fields except Category 2. Click Add Product |
| **Expected Result** | Toast error: "Category is required". Product is not saved. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## API — Negative

---

## TC-NEG-018

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-018 |
| **Module** | API — /api/verify-payment |
| **Title** | POST /api/verify-payment with missing reference returns 400 |
| **Priority** | P1 — Critical |
| **Preconditions** | Application is running locally |
| **Test Data** | Request body: `{}` |
| **Steps** | 1. Send POST to `/api/verify-payment` with empty JSON body |
| **Expected Result** | HTTP 400 response with body: `{ "error": "Payment reference is required" }` |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-019

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-019 |
| **Module** | API — /api/send-email |
| **Title** | POST /api/send-email with missing `to` field returns 400 |
| **Priority** | P1 — Critical |
| **Preconditions** | Application is running locally |
| **Test Data** | Request body: `{ "type": "welcome", "data": { "displayName": "Test" } }` |
| **Steps** | 1. Send POST to `/api/send-email` without `to` field |
| **Expected Result** | HTTP 400: `{ "error": "Missing required fields: 'to' and 'type' are required" }` |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-NEG-020

| Field | Detail |
|---|---|
| **Test Case ID** | TC-NEG-020 |
| **Module** | API — /api/send-email |
| **Title** | POST /api/send-email with invalid email format returns 400 |
| **Priority** | P2 — High |
| **Preconditions** | Application is running locally |
| **Test Data** | Request body: `{ "to": "notanemail", "type": "welcome", "data": { "displayName": "Test" } }` |
| **Steps** | 1. Send POST to `/api/send-email` with malformed email in `to` field |
| **Expected Result** | HTTP 400: `{ "error": "Invalid email format" }` |
| **Actual Result** | — |
| **Status** | Not Executed |
