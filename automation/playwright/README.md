# Glamistry — Playwright Automation Suite

## Overview

This directory contains the complete Playwright end-to-end test automation suite for the Glamistry fashion e-commerce platform. Tests are written in TypeScript using the Page Object Model pattern.

## Architecture

```
playwright/
├── pages/              Page Object classes — one per application page
├── fixtures/           Custom test fixtures extending Playwright's base test
├── tests/
│   ├── auth/           Login and registration tests
│   ├── functional/     Products, cart, wishlist, dashboard
│   ├── regression/     Smoke suite — run on every PR/deployment
│   └── negative/       Invalid inputs, access control, edge cases
├── utils/
│   ├── testData.ts     All test data and constants (no hardcoded credentials)
│   └── helpers.ts      Reusable utility functions
├── playwright.config.ts
├── tsconfig.json
└── .env.example
```

## Setup

### 1. Install dependencies

```bash
cd qa/automation/playwright
npm install
```

### 2. Install browsers

```bash
npx playwright install chromium firefox
```

### 3. Configure environment

```bash
cp .env.example .env
# Edit .env with your test account credentials and base URL
```

### 4. Pre-test requirements

Before running tests you must:
- Have the application running at `BASE_URL` (default: `http://localhost:3000`)
- Pre-create a regular user Firebase account (`TEST_USER_EMAIL` / `TEST_USER_PASSWORD`)
- Pre-create an admin Firebase account and set `role: "admin"` in Firestore (`users` collection)
- Ensure at least 3 products exist in the Firestore `products` collection
- Set `TEST_PRODUCT_SEARCH_TERM` to a word that matches at least one product name

## Running Tests

```bash
# All tests
npm test

# Auth tests only
npm run test:auth

# Functional tests
npm run test:functional

# Smoke regression (fastest — use for CI)
npm run test:smoke

# Negative tests
npm run test:negative

# Headed mode (see browser)
npm run test:headed

# Debug mode (step through)
npm run test:debug

# View HTML report
npm run report
```

## Selector Strategy

Selectors are chosen in this priority order to maximise stability:

1. `getByRole()` — ARIA roles (most stable)
2. `getByLabel()` — form labels
3. `getByPlaceholder()` — input placeholders
4. `getByText()` — visible text content
5. `locator('svg[class*="lucide-x"]')` — icon identification (last resort)

CSS class selectors are avoided since Tailwind utility classes change frequently.

## Test Data

All test values are defined in `utils/testData.ts`. No credentials are hardcoded in test files. All sensitive values come from `.env` via `process.env`.

## Authentication State

Playwright uses stored auth state (`playwright/.auth/user.json`) to avoid re-logging in before every test. The state is created by a global setup script on first run.

Tests that require a fresh unauthenticated session use a clean `page` fixture (no `storageState`).

## CI Integration

The suite integrates with GitHub Actions (see `.github/workflows/qa.yml`). In CI:
- `workers: 2` to limit Firebase concurrency
- `retries: 1` for flake tolerance
- HTML report uploaded as artifact

## Known Limitations

- Paystack payment flow cannot be automated end-to-end (requires real card interaction with Paystack iframe)
- Email delivery cannot be verified in automation (API response is asserted instead)
- Admin tests require manual Firebase role setup before running
