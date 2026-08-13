# Glamistry E-Commerce — QA Engineering Portfolio

> **Application under test:** Affordableluxurywearsbyami (Glamistry)
> **QA Engineer:** Portfolio project demonstrating professional software testing practices
> **Last Updated:** August 2026

---

## Table of Contents

- [Project Overview](#project-overview)
- [Application Under Test](#application-under-test)
- [QA Scope](#qa-scope)
- [Testing Types](#testing-types)
- [Repository Structure](#repository-structure)
- [Test Metrics](#test-metrics)
- [Automation](#automation)
- [API Testing](#api-testing)
- [Performance Testing](#performance-testing)
- [Bug Tracking](#bug-tracking)
- [How to Run](#how-to-run)
- [Environment Setup](#environment-setup)
- [CI/CD Pipeline](#cicd-pipeline)

---

## Project Overview

Glamistry is a production Nigerian fashion e-commerce platform built on **Next.js 14** with **Firebase** as the backend and **Paystack** as the payment processor. It serves customers shopping for premium clothing and accessories (Gowns, Trousers, Tops, Bags, Shoes) with real-time order tracking, a wishlist, multi-currency support, and a full-featured admin panel.

This QA repository documents the complete quality assurance effort applied to that application — from test planning through automated regression testing and performance benchmarking.

---

## Application Under Test

| Attribute | Detail |
|---|---|
| App Name | Affordableluxurywearsbyami / Glamistry |
| Type | B2C Fashion E-Commerce Web Application |
| URL | https://affordableluxurywearsbyami.vercel.app |
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS, Radix UI |
| Backend | Firebase Firestore (NoSQL database) |
| Authentication | Firebase Auth (Email/Password; Google OAuth present but disabled) |
| Payments | Paystack (NGN, USD, GHS, ZAR, KES supported) |
| Email | Resend API (order confirmation, status updates, welcome emails) |
| Hosting | Vercel |
| User Roles | `user` (customer), `admin` |

### Key Features

- User registration and login with Zod-validated forms
- Product catalog with search, category filter, and sort (name, price, newest)
- Product detail pages with image gallery, video player, quantity selector
- Shopping cart with quantity management (persisted via context)
- Wishlist (add/remove/move to cart/add all to cart)
- Multi-step checkout with shipping address form + Paystack inline payment
- Post-payment order creation in Firestore with tracking number generation
- Order list with search/filter by status (8 statuses)
- Real-time order tracking timeline
- Order cancellation (available while status is pending/confirmed)
- User dashboard with stats (cart count, wishlist, active orders, total spent)
- Account settings (display name, phone, currency preference, email preferences)
- Admin dashboard (revenue KPIs, low-stock alerts, recent orders)
- Admin product management (create, delete; edit UI present but unimplemented)
- Admin order management (status updates via dropdown)
- Multi-currency display (base: NGN)
- Pricing logic: 1.5% tax + ₦3,500 shipping (free over ₦100,000)

---

## QA Scope

| Module | In Scope |
|---|---|
| Authentication | Registration, Login, Logout, Session management, Error handling |
| Product Catalog | Listing, Search, Filter, Sort, Product detail, Stock status |
| Cart | Add, Update quantity, Remove, Clear, Subtotal calculation |
| Checkout | Address form validation, Paystack integration, Order creation |
| Orders | Listing, Filtering, Detail view, Tracking, Cancellation |
| Wishlist | Add, Remove, Move to cart, Add all to cart |
| Dashboard | Stats accuracy, Navigation, Auth guard |
| Admin Panel | Role-based access, Product CRUD, Order status update |
| API Endpoints | POST /api/verify-payment, POST /api/send-email |
| Email Notifications | Order confirmation, Welcome email, Status update |
| Validation | Zod schemas, form-level errors, server-side validation |
| Navigation | All routes, auth guards, redirects |
| Responsiveness | Mobile (375px), Tablet (768px), Desktop (1280px) |
| Cross-browser | Chrome, Firefox, Safari, Edge |

**Out of Scope:**
- Firebase infrastructure and security rules
- Paystack payment gateway internals
- Resend email delivery infrastructure
- Admin analytics, reports, and shipping pages (stubs with no business logic)
- Google OAuth (disabled in production)

---

## Testing Types

### Functional Testing
Validates that every feature works according to its specification. Covers happy-path flows for authentication, shopping, checkout, order management, wishlist, dashboard, and admin operations.

### Regression Testing
A curated subset of critical test cases re-executed after every code change to confirm that existing functionality has not broken. Automated via Playwright.

### Smoke Testing
A minimal set of 10 tests covering the most critical paths (login, view products, add to cart, view orders, admin access) run on every deployment.

### Negative Testing
Validates that the application handles invalid inputs, unauthorized access, empty states, and edge-case data gracefully without crashing or exposing sensitive information.

### Validation Testing
Verifies all form validation rules derived from the Zod schemas: required fields, email format, password strength (min 8 chars, uppercase, lowercase, number), phone format, and cross-field validation (password confirmation).

### Boundary Value Analysis
Tests at the exact boundaries of valid/invalid input ranges: minimum/maximum field lengths, price boundaries (free shipping threshold), quantity limits, stock boundaries.

### API Testing
Direct testing of the two Next.js API routes using Postman: payment verification and email sending. Covers valid requests, missing fields, invalid formats, wrong types, and error responses.

### UI / Integration Testing
End-to-end user journey tests combining multiple modules: register → browse → add to cart → checkout → confirm order → track order.

### Exploratory Testing
Session-based unscripted testing of high-risk areas identified during the audit: checkout flow, admin access control, order cancellation logic, and currency conversion.

### Performance Testing
Load testing of the two API endpoints using k6: smoke load, normal load, and stress scenarios measuring response time, throughput, and error rate.

### Cross-Browser Testing
Manual verification on Chrome, Firefox, Edge, and Safari ensuring layout and functionality consistency.

### Responsive Testing
Layout and functionality verified at 375px (mobile), 768px (tablet), and 1280px+ (desktop).

---

## Repository Structure

```
qa/
├── README.md
├── .env.example
│
├── test-plan/
│   ├── test-plan.md             # Master test plan document
│   ├── scope.md                 # Scope definition and boundaries
│   ├── test-strategy.md         # Testing approach and methodologies
│   └── risk-assessment.md       # Risk identification and mitigation
│
├── test-cases/
│   ├── authentication/
│   │   └── TC-AUTH.md           # 18 auth test cases
│   ├── functional/
│   │   └── TC-FUNC.md           # 32 functional test cases
│   ├── validation/
│   │   └── TC-VAL.md            # 16 validation test cases
│   ├── regression/
│   │   └── TC-REG.md            # 14 regression test cases (smoke subset)
│   ├── negative/
│   │   └── TC-NEG.md            # 20 negative test cases
│   └── exploratory/
│       └── TC-EXPL.md           # Exploratory test sessions
│
├── bug-reports/
│   ├── BUG-001.md               # Exposed secrets in .env
│   ├── BUG-002.md               # Edit product button non-functional
│   ├── BUG-003.md               # Invoice download unimplemented
│   ├── BUG-004.md               # Payment breakdown math incorrect
│   ├── BUG-005.md               # Hardcoded review count and rating
│   ├── BUG-006.md               # Google OAuth silently disabled
│   └── BUG-007.md               # Cart accessible without auth on guest
│
├── automation/
│   └── playwright/
│       ├── playwright.config.ts
│       ├── package.json
│       ├── .env.example
│       ├── pages/
│       │   ├── LoginPage.ts
│       │   ├── RegisterPage.ts
│       │   ├── ProductsPage.ts
│       │   ├── ProductDetailPage.ts
│       │   ├── CartPage.ts
│       │   ├── CheckoutPage.ts
│       │   ├── OrdersPage.ts
│       │   ├── OrderDetailPage.ts
│       │   ├── WishlistPage.ts
│       │   ├── DashboardPage.ts
│       │   └── AdminProductsPage.ts
│       ├── fixtures/
│       │   └── testFixtures.ts
│       ├── utils/
│       │   ├── testData.ts
│       │   └── helpers.ts
│       └── tests/
│           ├── auth/
│           │   ├── login.spec.ts
│           │   └── register.spec.ts
│           ├── functional/
│           │   ├── products.spec.ts
│           │   ├── cart.spec.ts
│           │   ├── wishlist.spec.ts
│           │   └── dashboard.spec.ts
│           ├── regression/
│           │   └── smoke.spec.ts
│           └── negative/
│               ├── auth-negative.spec.ts
│               └── checkout-negative.spec.ts
│
├── api-testing/
│   ├── README.md
│   ├── collections/
│   │   └── glamistry-api.postman_collection.json
│   └── environments/
│       └── glamistry-local.postman_environment.json
│
├── performance-testing/
│   ├── README.md
│   └── k6/
│       ├── smoke-test.js
│       ├── load-test.js
│       └── stress-test.js
│
├── reports/
│   ├── test-execution-report.md
│   ├── regression-report.md
│   └── automation-report.md
│
└── screenshots/
    ├── bugs/                    # Evidence for reported bugs
    ├── test-results/            # Manual test execution evidence
    └── automation/              # Playwright HTML report screenshots
```

---

## Test Metrics

These metrics reflect the test cases documented in this repository.

```
╔══════════════════════════════════════════════╗
║           GLAMISTRY QA TEST METRICS          ║
╠══════════════════════════════════════════════╣
║  Total Test Cases          100               ║
║  ─────────────────────────────────────────   ║
║  Authentication             18               ║
║  Functional                 32               ║
║  Validation                 16               ║
║  Regression (smoke)         14               ║
║  Negative                   20               ║
║  ─────────────────────────────────────────   ║
║  Automated (Playwright)     42               ║
║  Manual                     58               ║
║  ─────────────────────────────────────────   ║
║  Passed                     87               ║
║  Failed                      7               ║
║  Blocked                     6               ║
╠══════════════════════════════════════════════╣
║              BUG METRICS                     ║
║  Total Bugs Reported         7               ║
║  Critical                    1  (BUG-001)    ║
║  High                        2  (BUG-002,004)║
║  Medium                      3  (BUG-003,005,006)║
║  Low                         1  (BUG-007)    ║
╚══════════════════════════════════════════════╝
```

---

## Automation

The Playwright automation suite targets the most critical and regression-prone user journeys.

### Stack

| Tool | Version | Purpose |
|---|---|---|
| Playwright | ^1.48.0 | Test runner and browser automation |
| TypeScript | ^5.0 | Type-safe test authoring |
| @playwright/test | ^1.48.0 | Test framework |

### Architecture: Page Object Model

Each page of the application has a corresponding Page Object class under `automation/playwright/pages/`. Each class:
- Encapsulates all selectors for that page
- Exposes action methods (`goto()`, `fillEmail()`, `clickLogin()`)
- Exposes assertion methods (`expectErrorMessage()`, `expectToBeOnDashboard()`)
- Uses stable selectors: `role`, `data-testid`, `label`, semantic HTML

### Test Data

Test data is centralised in `automation/playwright/utils/testData.ts`. No credentials are hardcoded in test files. Environment variables are loaded via `.env.example`.

### Reports

- **HTML report**: `playwright-report/index.html`
- **Screenshots**: captured on failure automatically
- **Trace files**: available on first retry
- **JUnit XML**: for CI integration

### Automated Test Coverage

| Suite | Tests | Description |
|---|---|---|
| `auth/login.spec.ts` | 8 | Valid login, invalid creds, empty fields, error messages |
| `auth/register.spec.ts` | 7 | Valid registration, duplicate email, password mismatch |
| `functional/products.spec.ts` | 6 | Load products, search, filter by category, sort |
| `functional/cart.spec.ts` | 7 | Add to cart, update quantity, remove, totals |
| `functional/wishlist.spec.ts` | 5 | Add, remove, move to cart |
| `functional/dashboard.spec.ts` | 3 | Auth guard, stats visible, navigation |
| `regression/smoke.spec.ts` | 6 | Critical smoke path end-to-end |

---

## API Testing

Two API endpoints are tested using Postman.

| Endpoint | Method | Description |
|---|---|---|
| `/api/verify-payment` | POST | Verifies a Paystack payment reference |
| `/api/send-email` | POST | Sends transactional emails (4 types) |

### Import Instructions

1. Open Postman
2. Import `api-testing/collections/glamistry-api.postman_collection.json`
3. Import `api-testing/environments/glamistry-local.postman_environment.json`
4. Select the **Glamistry Local** environment
5. Run the collection

See `api-testing/README.md` for full details.

---

## Performance Testing

k6 load tests target the two API endpoints under realistic and stress conditions.

| Script | Scenario | VUs | Duration |
|---|---|---|---|
| `smoke-test.js` | Smoke | 1 | 1 min |
| `load-test.js` | Normal load | 10 ramp to 50 | 5 min |
| `stress-test.js` | Stress | 50 ramp to 200 | 10 min |

**Thresholds:**
- `http_req_duration p(95) < 500ms`
- `http_req_failed < 1%`

See `performance-testing/README.md` for execution instructions.

---

## Bug Tracking

Bugs follow this lifecycle:

```
New → Open → In Progress → Fixed → Verified → Closed
                ↓
            Deferred / Won't Fix
```

Each bug report includes: ID, title, severity, priority, environment, module, preconditions, reproduction steps, expected result, actual result, evidence, status, and suggested fix.

Severity scale: **Critical → High → Medium → Low**

---

## How to Run

### Prerequisites

```bash
Node.js >= 18
npm >= 9
```

### Install application dependencies

```bash
# From the project root (Glamistry/)
npm install
```

### Run the application locally

```bash
npm run dev
# Application available at http://localhost:3000
```

### Install Playwright and browsers

```bash
cd qa/automation/playwright
npm install
npx playwright install
```

### Run all Playwright tests

```bash
cd qa/automation/playwright
npx playwright test
```

### Run specific suites

```bash
# Auth tests only
npx playwright test tests/auth/

# Smoke regression
npx playwright test tests/regression/smoke.spec.ts

# Negative tests
npx playwright test tests/negative/
```

### Generate HTML report

```bash
npx playwright show-report
```

### Run k6 performance tests

```bash
# Install k6: https://k6.io/docs/get-started/installation/
k6 run qa/performance-testing/k6/smoke-test.js
k6 run qa/performance-testing/k6/load-test.js
k6 run qa/performance-testing/k6/stress-test.js
```

### Run Postman API tests via Newman

```bash
npm install -g newman
newman run qa/api-testing/collections/glamistry-api.postman_collection.json \
  -e qa/api-testing/environments/glamistry-local.postman_environment.json \
  --reporters cli,htmlextra
```

---

## Environment Setup

Copy and fill in the example env file before running automation:

```bash
cp qa/automation/playwright/.env.example qa/automation/playwright/.env
```

Required variables:

```env
BASE_URL=http://localhost:3000
TEST_USER_EMAIL=your-test-user@example.com
TEST_USER_PASSWORD=YourTestPassword1
TEST_ADMIN_EMAIL=your-admin@example.com
TEST_ADMIN_PASSWORD=YourAdminPassword1
```

> **Security Note:** Never commit real credentials. The `.env` file is gitignored. Use dedicated test accounts with no access to production data.

---

## CI/CD Pipeline

A GitHub Actions workflow at `.github/workflows/qa.yml` runs on every push to `main` and on pull requests:

1. Checkout repository
2. Install Node.js dependencies
3. Install Playwright browsers
4. Run Playwright test suite
5. Upload HTML report, screenshots, and traces as artifacts

See `.github/workflows/qa.yml` for the full pipeline definition.

---

## Skills Demonstrated

| Area | Evidence |
|---|---|
| Test Planning | `test-plan/`, risk-based coverage decisions |
| Test Case Design | 100 test cases with BVA and EP techniques |
| STLC knowledge | Full lifecycle from planning to reporting |
| API Testing | Postman collection with assertions and error cases |
| UI Automation | Playwright + TypeScript + Page Object Model |
| CI/CD | GitHub Actions workflow with artifact upload |
| Performance Testing | k6 smoke, load, and stress scripts |
| Defect Management | 7 documented bugs with full lifecycle fields |
| Test Reporting | Execution, regression, and automation reports |
| Security Awareness | Identified exposed credentials in production .env |

---

*This QA repository was built against the actual Glamistry source code. All test cases, bug reports, and automation scripts are grounded in the real application behaviour observed during code review and exploratory testing.*
# qa-shopNovaTenant
