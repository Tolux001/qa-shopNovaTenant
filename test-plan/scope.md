# Test Scope — Glamistry E-Commerce Platform

**Document ID:** TS-SCOPE-001
**Version:** 1.0
**Date:** August 2026

---

## 1. Application Overview

Glamistry is a production B2C fashion e-commerce web application serving the Nigerian market. It allows customers to browse clothing and accessories, manage a cart and wishlist, complete purchases via Paystack, and track deliveries. An admin panel provides product and order management.

---

## 2. In-Scope Features

### 2.1 Authentication Module
| Feature | Included |
|---|---|
| Email/password registration | ✅ |
| Email/password login | ✅ |
| Logout | ✅ |
| Auth guard (redirect unauthenticated users) | ✅ |
| Session persistence across page refresh | ✅ |
| Firebase error code mapping to user messages | ✅ |
| Password show/hide toggle | ✅ |
| Google OAuth login | ❌ Disabled in production — out of scope |
| Password reset flow | ❌ UI stub only — out of scope |

### 2.2 Product Catalog
| Feature | Included |
|---|---|
| Product listing page (all products) | ✅ |
| Search by name, description, category | ✅ |
| Filter by category (Gown, Trouser, Top, Bag, Shoes, Cloth) | ✅ |
| Sort (name A-Z, price low-high, price high-low, newest) | ✅ |
| Clear filters | ✅ |
| Active filter badges | ✅ |
| Product count display | ✅ |
| Product detail page | ✅ |
| Image gallery with thumbnail selection | ✅ |
| Video player on product detail | ✅ |
| In-stock / out-of-stock display | ✅ |
| Quantity selector (1–10) | ✅ |
| Add to cart from detail page | ✅ |
| Wishlist toggle from detail page | ✅ |
| Share product (Web Share API / clipboard fallback) | ✅ |
| Static reviews (hardcoded — not a dynamic system) | ✅ tested as static content |

### 2.3 Shopping Cart
| Feature | Included |
|---|---|
| Add item to cart | ✅ |
| Increase / decrease quantity via buttons | ✅ |
| Manual quantity input | ✅ |
| Remove single item | ✅ |
| Clear entire cart | ✅ |
| Subtotal calculation | ✅ |
| Tax calculation (1.5%) | ✅ |
| Shipping fee (₦3,500 or free over ₦100,000) | ✅ |
| Total calculation | ✅ |
| Free delivery threshold message | ✅ |
| Cart count badge in navbar | ✅ |
| Empty cart state | ✅ |
| Auth guard (redirect to login) | ✅ |

### 2.4 Checkout
| Feature | Included |
|---|---|
| Shipping address form (fullName, phone, address, city, state, zipCode, country) | ✅ |
| Required field validation | ✅ |
| Auto-fill from user profile | ✅ |
| Paystack payment initialisation | ✅ |
| Currency support check (NGN, USD, GHS, ZAR, KES) | ✅ |
| Unsupported currency alert | ✅ |
| POST /api/verify-payment call on success | ✅ |
| Order creation in Firestore on verified payment | ✅ |
| Tracking number generation | ✅ |
| Order confirmation email trigger | ✅ |
| Cart cleared after successful order | ✅ |
| Redirect to order detail page | ✅ |
| Payment cancel handling | ✅ |
| Payment error handling | ✅ |
| Auth guard | ✅ |
| Empty cart guard | ✅ |

### 2.5 Order Management
| Feature | Included |
|---|---|
| Order list for authenticated user | ✅ |
| Search by order ID, tracking number, product name | ✅ |
| Filter by status | ✅ |
| Order status badge (8 states) | ✅ |
| Order detail page | ✅ |
| Order tracking timeline | ✅ |
| Ownership check (user can only see own orders) | ✅ |
| Order cancellation (pending/confirmed only) | ✅ |
| Invoice download button | ⚠️ Present but unimplemented — tested as known defect |
| Auth guard | ✅ |

### 2.6 Wishlist
| Feature | Included |
|---|---|
| Add product to wishlist | ✅ |
| Remove product from wishlist | ✅ |
| Move single item to cart | ✅ |
| Add all wishlist items to cart | ✅ |
| Empty state | ✅ |
| Out-of-stock badge | ✅ |
| Wishlist count in dashboard | ✅ |

### 2.7 User Dashboard
| Feature | Included |
|---|---|
| Welcome message with user name | ✅ |
| Cart item count stat | ✅ |
| Wishlist count stat | ✅ |
| Active orders count stat | ✅ |
| Total spent stat | ✅ |
| Recent orders list | ✅ |
| Quick action navigation | ✅ |
| Auth guard | ✅ |

### 2.8 Account Settings
| Feature | Included |
|---|---|
| Display name update | ✅ |
| Phone number update | ✅ |
| Email display (read-only) | ✅ |
| Currency selector | ✅ |
| Account information display | ✅ |
| Email preferences (configure button present) | ⚠️ Stub |
| SMS notifications | ⚠️ Stub |

### 2.9 Admin Panel
| Feature | Included |
|---|---|
| Role-based route protection (admin only) | ✅ |
| Small screen warning modal | ✅ |
| Dashboard KPIs (users, products, orders, revenue) | ✅ |
| Low-stock alert (≤ 5 units) | ✅ |
| Recent orders preview | ✅ |
| Monthly revenue calculation | ✅ |
| Product listing table | ✅ |
| Add product (all fields) | ✅ |
| Delete product | ✅ |
| Edit product | ⚠️ Button present, functionality missing — documented as BUG-002 |
| Order listing (all orders) | ✅ |
| Order status update via dropdown | ✅ |
| Customers page | ⚠️ Page exists but content TBD |
| Analytics page | ⚠️ Navigation stub |
| Reports page | ⚠️ Navigation stub |
| Shipping page | ⚠️ Navigation stub |

### 2.10 API Endpoints
| Endpoint | Method | Included |
|---|---|---|
| /api/verify-payment | POST | ✅ |
| /api/send-email | POST | ✅ |

### 2.11 Email Notifications
| Type | Included |
|---|---|
| Welcome email (on registration) | ✅ |
| Order confirmation email | ✅ |
| Order status update email | ✅ |
| Custom email | ✅ (API level) |

---

## 3. Out of Scope

| Item | Reason |
|---|---|
| Google OAuth login | Disabled in production code |
| Firebase Security Rules | Infrastructure concern, not application logic |
| Firestore indexing | DevOps concern |
| Paystack card processing | Third-party gateway internals |
| Resend email delivery | Third-party service internals |
| Admin Analytics page | No business logic implemented |
| Admin Reports page | Navigation stub only |
| Admin Shipping page | Navigation stub only |
| WCAG accessibility audit | Requires specialist tooling and manual assistive tech testing |
| SEO/metadata testing | Outside QA scope |
| Native mobile app | Web-only application |
| Password reset flow | Only the UI button exists — no route implemented |

---

## 4. Feature Risk Classification

| Feature | Risk Level | Rationale |
|---|---|---|
| Checkout / Payment | Critical | Money movement; order data integrity |
| Authentication | High | Security; session management |
| Admin access control | High | Unauthorised admin access risk |
| Order creation | High | Post-payment data persistence |
| Cart calculations | High | Incorrect totals affect payment amount |
| Product CRUD | Medium | Admin data management |
| Wishlist | Medium | User experience feature |
| Email notifications | Medium | Customer communication |
| Dashboard stats | Low | Display-only, no transactions |
| Account settings | Low | Non-critical profile data |
