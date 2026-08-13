# Functional Test Cases

**Module:** Product Catalog, Cart, Checkout, Orders, Wishlist, Dashboard, Admin
**Total Cases:** 32
**Last Updated:** August 2026

---

## PRODUCT CATALOG

---

## TC-FUNC-001

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-001 |
| **Module** | Product Catalog |
| **Title** | Products page loads and displays all products from Firestore |
| **Priority** | P1 — Critical |
| **Preconditions** | At least 3 products exist in the Firestore `products` collection |
| **Test Data** | None |
| **Steps** | 1. Navigate to `/products` 2. Wait for loading skeleton to complete |
| **Expected Result** | All products are displayed in a responsive grid. "Showing X of X products" count is visible and accurate. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-002

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-002 |
| **Module** | Product Catalog — Search |
| **Title** | Search returns products matching the search term |
| **Priority** | P1 — Critical |
| **Preconditions** | Products exist with known names in Firestore |
| **Test Data** | Search term: name or partial name of an existing product |
| **Steps** | 1. Navigate to `/products` 2. Type a known product name in the search input |
| **Expected Result** | Filtered product list shows only products whose name, description, or category matches the search term. Active filter badge appears: `Search: "term"` |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-003

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-003 |
| **Module** | Product Catalog — Search |
| **Title** | Search with no matching term shows empty state |
| **Priority** | P2 — High |
| **Preconditions** | None |
| **Test Data** | Search term: `zzzznonexistent` |
| **Steps** | 1. Navigate to `/products` 2. Enter `zzzznonexistent` in the search input |
| **Expected Result** | "No products found" state displays with "Try adjusting your search" message and a "Clear all filters" button |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-004

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-004 |
| **Module** | Product Catalog — Filter |
| **Title** | Category filter shows only products in selected category |
| **Priority** | P1 — Critical |
| **Preconditions** | Products of at least 2 different categories exist |
| **Test Data** | Category: `Gown` |
| **Steps** | 1. Navigate to `/products` 2. Select "Gown" from the Category dropdown |
| **Expected Result** | Only products with `category === "Gown"` are displayed. Active filter badge `Category: Gown` appears. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-005

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-005 |
| **Module** | Product Catalog — Sort |
| **Title** | Sort by price low-to-high orders products correctly |
| **Priority** | P2 — High |
| **Preconditions** | At least 2 products with different prices exist |
| **Test Data** | Sort: `Price: Low to High` |
| **Steps** | 1. Navigate to `/products` 2. Select "Price: Low to High" from the Sort dropdown |
| **Expected Result** | Products are ordered ascending by price. First product has the lowest price. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-006

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-006 |
| **Module** | Product Catalog — Clear Filters |
| **Title** | Clear Filters resets search and category to default |
| **Priority** | P2 — High |
| **Preconditions** | Search term and/or category filter are active |
| **Test Data** | Search: `Gown` / Category: `Gown` |
| **Steps** | 1. Apply a search term and category filter 2. Click "Clear Filters" |
| **Expected Result** | Search field is empty, category returns to "All Categories", all products are displayed, no active filter badges visible |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-007

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-007 |
| **Module** | Product Detail |
| **Title** | Product detail page displays correct product information |
| **Priority** | P1 — Critical |
| **Preconditions** | A product with a known ID exists in Firestore |
| **Test Data** | Valid product ID |
| **Steps** | 1. Navigate to `/products` 2. Click on a product card |
| **Expected Result** | Product detail page loads with: product name, price (formatted), category, in-stock status, description, image, and quantity selector |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-008

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-008 |
| **Module** | Product Detail |
| **Title** | Out-of-stock product has disabled Add to Cart button |
| **Priority** | P1 — Critical |
| **Preconditions** | A product exists with `inStock: false` in Firestore |
| **Test Data** | Out-of-stock product ID |
| **Steps** | 1. Navigate to the detail page of an out-of-stock product |
| **Expected Result** | "Out of Stock" overlay appears on the product image. "Add to Cart" button is disabled. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## CART

---

## TC-FUNC-009

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-009 |
| **Module** | Cart |
| **Title** | Adding a product to cart increases cart badge count |
| **Priority** | P1 — Critical |
| **Preconditions** | User is logged in. In-stock product exists. |
| **Test Data** | Any in-stock product |
| **Steps** | 1. Navigate to `/products` 2. Click a product to open detail page 3. Click "Add to Cart" 4. Observe the cart icon in the navbar |
| **Expected Result** | Cart badge count increments by 1. Toast "X [product name] added to cart!" appears. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-010

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-010 |
| **Module** | Cart |
| **Title** | Cart displays correct subtotal, tax (1.5%), and shipping fee |
| **Priority** | P1 — Critical |
| **Preconditions** | Cart contains at least 1 item with known price. Total < ₦100,000 |
| **Test Data** | Product price: ₦50,000 |
| **Steps** | 1. Add a ₦50,000 product to cart 2. Navigate to `/cart` |
| **Expected Result** | Subtotal = ₦50,000 / Tax (1.5%) = ₦750 / Delivery = ₦3,500 / Total = ₦54,250 |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-011

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-011 |
| **Module** | Cart |
| **Title** | Free shipping message appears when cart total exceeds ₦100,000 |
| **Priority** | P2 — High |
| **Preconditions** | Cart contains product(s) totalling over ₦100,000 |
| **Test Data** | Product(s) with combined price > ₦100,000 |
| **Steps** | 1. Add item(s) totalling > ₦100,000 to cart 2. Navigate to `/cart` |
| **Expected Result** | Delivery shows as "Free". Green "🎉 You qualify for free delivery!" banner is displayed. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-012

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-012 |
| **Module** | Cart |
| **Title** | Increasing item quantity updates totals correctly |
| **Priority** | P1 — Critical |
| **Preconditions** | Cart has 1 item at quantity 1 |
| **Test Data** | Any item already in cart |
| **Steps** | 1. Navigate to `/cart` 2. Click the "+" button to increase quantity to 2 3. Observe displayed totals |
| **Expected Result** | Item subtotal doubles. Cart subtotal, tax, and total update accordingly. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-013

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-013 |
| **Module** | Cart |
| **Title** | Removing an item from cart removes it completely |
| **Priority** | P1 — Critical |
| **Preconditions** | Cart has exactly 1 item |
| **Test Data** | None |
| **Steps** | 1. Navigate to `/cart` 2. Click the trash icon for the item |
| **Expected Result** | Item is removed. Empty cart state is displayed with "Your cart is empty" message and "Continue Shopping" button. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-014

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-014 |
| **Module** | Cart |
| **Title** | Clear Cart removes all items at once |
| **Priority** | P2 — High |
| **Preconditions** | Cart has 2 or more items |
| **Test Data** | None |
| **Steps** | 1. Add multiple items to cart 2. Navigate to `/cart` 3. Click "Clear Cart" |
| **Expected Result** | All items are removed. Empty cart state is displayed. Cart badge in navbar shows 0. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## CHECKOUT

---

## TC-FUNC-015

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-015 |
| **Module** | Checkout |
| **Title** | Checkout form pre-fills user's display name and phone from profile |
| **Priority** | P2 — High |
| **Preconditions** | User is logged in and has `displayName` and `phone` in their Firestore user document |
| **Test Data** | User with saved display name and phone |
| **Steps** | 1. Log in 2. Navigate to `/checkout` (with items in cart) |
| **Expected Result** | Full Name field is pre-populated with user's display name. Phone field is pre-populated with user's phone number. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-016

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-016 |
| **Module** | Checkout |
| **Title** | Pay button is disabled until all required address fields are filled |
| **Priority** | P1 — Critical |
| **Preconditions** | User is on `/checkout` with items in cart |
| **Test Data** | Various incomplete address combinations |
| **Steps** | 1. Navigate to `/checkout` 2. Leave one or more required fields (fullName, phone, address, city, state) empty 3. Observe Pay button state |
| **Expected Result** | Pay button remains disabled until all 5 required fields contain non-empty values |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-017

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-017 |
| **Module** | Checkout |
| **Title** | Unsupported currency shows alert and disables Pay button |
| **Priority** | P2 — High |
| **Preconditions** | User is on checkout with items in cart |
| **Test Data** | Currency set to EUR (unsupported by Paystack) in account settings |
| **Steps** | 1. Change currency to EUR in settings 2. Navigate to `/checkout` with items 3. Observe alert and Pay button |
| **Expected Result** | Yellow alert: "Currency Not Supported: Paystack doesn't support EUR." Pay button is disabled. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## ORDERS

---

## TC-FUNC-018

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-018 |
| **Module** | Orders |
| **Title** | Orders page lists all orders for the authenticated user |
| **Priority** | P1 — Critical |
| **Preconditions** | User has at least 1 completed order |
| **Test Data** | User with existing orders |
| **Steps** | 1. Log in as user with orders 2. Navigate to `/orders` |
| **Expected Result** | All orders for this user are listed. Each order card shows order ID, date, status badge, items preview, and total amount. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-019

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-019 |
| **Module** | Orders |
| **Title** | Order status filter shows only orders matching selected status |
| **Priority** | P2 — High |
| **Preconditions** | User has orders with at least 2 different statuses |
| **Test Data** | Filter: `Delivered` |
| **Steps** | 1. Navigate to `/orders` 2. Select "Delivered" from the status filter dropdown |
| **Expected Result** | Only orders with status `delivered` are shown |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-020

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-020 |
| **Module** | Orders |
| **Title** | Order detail page shows order items, tracking timeline, and payment info |
| **Priority** | P1 — Critical |
| **Preconditions** | User has a completed order with a known order ID |
| **Test Data** | Valid order ID owned by the logged-in user |
| **Steps** | 1. Navigate to `/orders` 2. Click "View Details" on an order |
| **Expected Result** | Order detail page renders with: order ID, items list with images and quantities, tracking timeline, payment method, payment status, and payment reference. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-021

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-021 |
| **Module** | Orders |
| **Title** | Order in "pending" status can be cancelled by the customer |
| **Priority** | P1 — Critical |
| **Preconditions** | User has an order with `status: "pending"` |
| **Test Data** | Pending order ID |
| **Steps** | 1. Navigate to the order detail page of a pending order 2. Click "Cancel Order" button 3. Confirm cancellation |
| **Expected Result** | Order status updates to `cancelled`. "Order cancelled successfully" toast appears. Cancel Order button disappears. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-022

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-022 |
| **Module** | Orders |
| **Title** | Order in "shipped" status cannot be cancelled |
| **Priority** | P1 — Critical |
| **Preconditions** | User has an order with `status: "shipped"` |
| **Test Data** | Shipped order ID |
| **Steps** | 1. Navigate to the order detail page of a shipped order |
| **Expected Result** | "Cancel Order" button is not present on the page |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## WISHLIST

---

## TC-FUNC-023

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-023 |
| **Module** | Wishlist |
| **Title** | Product can be added to wishlist from product detail page |
| **Priority** | P2 — High |
| **Preconditions** | User is logged in. Product is not already in wishlist. |
| **Test Data** | Any in-stock product |
| **Steps** | 1. Navigate to a product detail page 2. Click the heart icon |
| **Expected Result** | Heart icon fills red. Toast "X added to wishlist" appears. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-024

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-024 |
| **Module** | Wishlist |
| **Title** | Product can be moved from wishlist to cart |
| **Priority** | P2 — High |
| **Preconditions** | User is logged in. Wishlist has at least 1 in-stock item. |
| **Test Data** | In-stock product in wishlist |
| **Steps** | 1. Navigate to `/wishlist` 2. Click "Move" button on a product |
| **Expected Result** | Product is added to cart. Product is removed from wishlist. Toast "X moved to cart" appears. Cart badge count increments. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-025

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-025 |
| **Module** | Wishlist |
| **Title** | "Add All to Cart" moves all wishlist items to cart |
| **Priority** | P2 — High |
| **Preconditions** | Wishlist has 2 or more in-stock items |
| **Test Data** | Multiple in-stock wishlist items |
| **Steps** | 1. Navigate to `/wishlist` 2. Click "Add All to Cart" button |
| **Expected Result** | All in-stock items are added to cart. Toast "X items added to cart" appears. Cart badge count increases by the number of items added. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## DASHBOARD

---

## TC-FUNC-026

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-026 |
| **Module** | Dashboard |
| **Title** | Dashboard displays correct cart item count |
| **Priority** | P2 — High |
| **Preconditions** | User is logged in with 2 items in cart |
| **Test Data** | 2 cart items |
| **Steps** | 1. Add 2 items to cart 2. Navigate to `/dashboard` |
| **Expected Result** | Cart Items stat card displays "2" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-027

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-027 |
| **Module** | Dashboard |
| **Title** | Unauthenticated user accessing /dashboard is redirected to /login |
| **Priority** | P1 — Critical |
| **Preconditions** | No active session |
| **Test Data** | None |
| **Steps** | 1. Ensure no user is logged in 2. Navigate directly to `/dashboard` |
| **Expected Result** | User is redirected to `/login` |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## ADMIN PANEL

---

## TC-FUNC-028

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-028 |
| **Module** | Admin — Products |
| **Title** | Admin can add a new product with all required fields |
| **Priority** | P1 — Critical |
| **Preconditions** | Logged in as admin |
| **Test Data** | Name: `Test Gown QA` / Price: `15000` / Category: `Gown` / Stock: `10` / Image: `https://i.ibb.co/4ZD9M44S/c54960cc-3981-499e-a25c-261f09ce8d47.jpg` |
| **Steps** | 1. Navigate to `/admin/products` 2. Click "Add Product" 3. Fill required fields 4. Click "Add Product" in dialog |
| **Expected Result** | Success toast "Product added successfully!" appears. Product appears in the products table. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-029

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-029 |
| **Module** | Admin — Products |
| **Title** | Admin can delete a product |
| **Priority** | P1 — Critical |
| **Preconditions** | Logged in as admin. At least 1 product exists. |
| **Test Data** | Product added in TC-FUNC-028 |
| **Steps** | 1. Navigate to `/admin/products` 2. Click the trash icon for a product 3. Confirm deletion in browser dialog |
| **Expected Result** | Success toast "Product deleted successfully!" appears. Product is removed from the table. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-030

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-030 |
| **Module** | Admin — Products |
| **Title** | Edit product button exists but does nothing (known defect) |
| **Priority** | P1 — Critical |
| **Preconditions** | Logged in as admin. At least 1 product exists. |
| **Test Data** | Any existing product |
| **Steps** | 1. Navigate to `/admin/products` 2. Click the edit (pencil) icon for any product |
| **Expected Result** | **Expected (ideal):** Edit dialog opens with product fields pre-filled |
| **Actual Result** | Nothing happens. No dialog opens, no navigation occurs. |
| **Status** | **FAILED** — See BUG-002 |

---

## TC-FUNC-031

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-031 |
| **Module** | Admin — Orders |
| **Title** | Admin can update an order status |
| **Priority** | P1 — Critical |
| **Preconditions** | Logged in as admin. At least 1 order exists with status `confirmed`. |
| **Test Data** | Confirmed order ID |
| **Steps** | 1. Navigate to `/admin/orders` 2. Find a confirmed order 3. Click the status dropdown 4. Select "Processing" |
| **Expected Result** | Order status updates to `processing` in the UI. Change is persisted to Firestore. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-FUNC-032

| Field | Detail |
|---|---|
| **Test Case ID** | TC-FUNC-032 |
| **Module** | Admin — Dashboard |
| **Title** | Admin dashboard shows correct KPI card values |
| **Priority** | P2 — High |
| **Preconditions** | Logged in as admin. Known product and order counts in Firestore. |
| **Test Data** | None |
| **Steps** | 1. Navigate to `/admin` 2. Wait for loading to complete |
| **Expected Result** | KPI cards display: Total Users (count from `users` collection), Total Products (count from `products` collection), Total Orders (count from `orders` collection), Total Revenue (sum of `totalAmount` where `paymentStatus === "completed"`) |
| **Actual Result** | — |
| **Status** | Not Executed |
