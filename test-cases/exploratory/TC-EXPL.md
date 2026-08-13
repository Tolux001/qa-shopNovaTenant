# Exploratory Test Sessions

**Module:** High-risk areas — Checkout, Admin Access Control, Order Cancellation, Search/Filter
**Format:** Session-based exploratory testing (SBET)
**Last Updated:** August 2026

---

## Session 1 — Checkout Flow and Currency Handling

| Field | Detail |
|---|---|
| **Session ID** | EXPL-SESSION-001 |
| **Charter** | Explore the checkout flow with different address inputs, currency states, and edge-case scenarios |
| **Tester** | QA Engineer |
| **Duration** | 60 minutes |
| **Area** | `/checkout`, `/cart`, currency context |
| **Risk Level** | Critical |

### Setup
- Logged in as a valid user
- Cart contains at least 1 in-stock product
- Currency set to NGN (default)

### Findings

| ID | Observation | Type | Severity |
|---|---|---|---|
| EXPL-001-A | Whitespace-only values in required address fields pass the visual check but `isFormValid()` correctly trims them — Pay button stays disabled. | Observation | — |
| EXPL-001-B | Switching currency from NGN to EUR after loading checkout shows the unsupported currency alert correctly. Switching back to NGN removes the alert and re-enables the Pay button. | Pass | — |
| EXPL-001-C | ZipCode field is optional and accepts any string including letters — no format validation present. A UK postcode or random text is accepted. | Risk | Medium |
| EXPL-001-D | Country field defaults to "Nigeria" but accepts any free-text value. No dropdown or validation. User could enter an invalid country. | Risk | Low |
| EXPL-001-E | When cart is emptied in another tab while checkout is open, navigating away and back to checkout redirects to `/cart` as expected (guard works). | Pass | — |
| EXPL-001-F | Clicking "Pay" twice in rapid succession before Paystack iframe loads does not create duplicate payment attempts — button is disabled after first click. | Pass | — |
| EXPL-001-G | The order summary on checkout shows Tax as "1%" in the label but the actual calculation is `total * 0.015` (1.5%). Label is inconsistent with cart page which shows "Tax (1.5%)". | **Potential Defect** | Medium |

### Summary
The checkout flow is functionally sound for the happy path. Key risks are the absence of address field format validation (zipCode, country) and a tax label inconsistency between the cart and checkout pages.

---

## Session 2 — Admin Panel Access Control

| Field | Detail |
|---|---|
| **Session ID** | EXPL-SESSION-002 |
| **Charter** | Explore admin panel access control — attempt to access all admin routes as a non-admin user and verify protection |
| **Tester** | QA Engineer |
| **Duration** | 45 minutes |
| **Area** | `/admin`, `/admin/products`, `/admin/orders`, `/admin/customers`, `/admin/analytics`, `/admin/reports`, `/admin/shipping`, `/admin/settings` |
| **Risk Level** | High |

### Setup
- Two accounts: one with `role: "user"`, one with `role: "admin"`

### Findings

| ID | Observation | Type | Severity |
|---|---|---|---|
| EXPL-002-A | All `/admin/*` routes protected by `AdminLayout`. Non-admin users are redirected to `/` for all sub-routes tested. | Pass | — |
| EXPL-002-B | Admin dashboard shows a modal warning on screens ≤ 625px width. The warning fires on load via `window.innerWidth` check — this runs only once and does not re-check on resize. A user could resize after load to bypass the warning without actually having an adequate screen. | Observation | Low |
| EXPL-002-C | `/admin/analytics`, `/admin/reports`, `/admin/shipping` routes render an empty page with only the sidebar — no content, no "coming soon" message. | Risk | Medium |
| EXPL-002-D | Admin order status update dropdown has no confirmation dialog. Status can be changed from "delivered" back to "pending" in one click — no state machine guard on the frontend. | **Potential Defect** | High |
| EXPL-002-E | Admin product table Edit button renders but is completely non-functional. No `onClick` handler exists. | **Verified Defect** | High — see BUG-002 |
| EXPL-002-F | The admin can delete a product that is currently in a customer's cart (context-based) — the cart will still show the product data loaded at add-time, but the product detail page will return "Product not found". | Risk | Medium |

### Summary
Access control is correctly implemented via the `AdminLayout` role check. Key gaps are the missing Edit product functionality, unrestricted backward status transitions, and stub pages rendering as blank.

---

## Session 3 — Order Cancellation Logic

| Field | Detail |
|---|---|
| **Session ID** | EXPL-SESSION-003 |
| **Charter** | Explore order cancellation across all 8 status states and verify the `canCancelOrder` business rule |
| **Tester** | QA Engineer |
| **Duration** | 45 minutes |
| **Area** | `/orders/[orderId]`, `lib/order-utils.ts` |
| **Risk Level** | High |

### Setup
- Manually set test orders to each status in Firestore to test all transitions

### Findings

| ID | Observation | Type | Severity |
|---|---|---|---|
| EXPL-003-A | Orders with `status: "pending"` show "Cancel Order" button — cancellation works correctly. | Pass | — |
| EXPL-003-B | Orders with `status: "confirmed"` show "Cancel Order" button — cancellation works correctly. | Pass | — |
| EXPL-003-C | Orders with `status: "processing"`, `"shipped"`, `"out_for_delivery"`, `"delivered"`, `"cancelled"`, `"refunded"` do NOT show Cancel Order button. | Pass | — |
| EXPL-003-D | After cancellation, a new tracking event `{ status: "cancelled", message: "Order cancelled by customer" }` is appended to `trackingEvents` in Firestore. Timeline updates visually on page. | Pass | — |
| EXPL-003-E | The "Cancel Order" button does not show a confirmation dialog before proceeding — cancellation is immediate. This is a UX risk for accidental cancellations. | Risk | Medium |
| EXPL-003-F | Cancelled orders continue to appear in the order list correctly with a red "cancelled" badge. | Pass | — |

### Summary
The cancellation logic based on `canCancelOrder(status)` is correctly implemented. UX risk: no confirmation dialog before destructive action.

---

## Session 4 — Search and Filter Edge Cases

| Field | Detail |
|---|---|
| **Session ID** | EXPL-SESSION-004 |
| **Charter** | Explore product search and filter interactions for edge cases, special characters, and combined filter states |
| **Tester** | QA Engineer |
| **Duration** | 30 minutes |
| **Area** | `/products` |
| **Risk Level** | Medium |

### Findings

| ID | Observation | Type | Severity |
|---|---|---|---|
| EXPL-004-A | Search is case-insensitive (uses `.toLowerCase()`). Searching "GOWN" finds products with "gown" in name/description/category. | Pass | — |
| EXPL-004-B | Searching with special characters like `!@#$%` returns empty results gracefully — no crash, no JavaScript error. | Pass | — |
| EXPL-004-C | Combining search term + category filter works correctly — both filters apply simultaneously with AND logic. | Pass | — |
| EXPL-004-D | "Clear Filters" button resets search, category, and sort. Products reload to full list. Both active filter badges disappear. | Pass | — |
| EXPL-004-E | Search is client-side only (filters already-fetched products). Searching very long strings (500+ chars) causes no crash or performance issue because it operates on the in-memory array. | Pass | — |
| EXPL-004-F | Sort by "Newest First" depends on Firestore `createdAt` field being a valid timestamp. Products without `createdAt` fallback to `new Date()` at fetch time — they may sort inconsistently. | Risk | Low |
| EXPL-004-G | Product count "Showing X of Y products" updates correctly and instantly with every filter/search change. | Pass | — |

### Summary
Search and filter functionality is robust. Client-side filtering means all filtering operations are fast and resilient. The only risk is the sort-by-newest fallback for products without a valid `createdAt`.
