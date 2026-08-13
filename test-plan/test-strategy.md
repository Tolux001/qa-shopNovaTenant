# Test Strategy — Glamistry E-Commerce Platform

**Document ID:** TS-STRAT-001
**Version:** 1.0
**Date:** August 2026

---

## 1. Purpose

This document defines the overall testing strategy applied to the Glamistry e-commerce platform. It describes how different testing types are used, when they are applied, the tools used, and how quality is measured.

---

## 2. Testing Pyramid

```
         ┌─────────────────────┐
         │   E2E / UI Tests     │  ← Playwright (42 automated)
         │  (critical journeys) │
         ├─────────────────────┤
         │   API / Integration  │  ← Postman + k6
         │   Tests              │
         ├─────────────────────┤
         │   Unit / Component   │  ← Not present in this codebase
         │   Tests              │     (documented as a risk)
         └─────────────────────┘
```

The Glamistry codebase has no existing unit tests. QA coverage is therefore applied at the integration and E2E layers. This is noted as a risk — unit test coverage would reduce the regression burden on E2E tests significantly.

---

## 3. Testing Levels and Approaches

### 3.1 Manual Testing

**When used:**
- Exploratory testing sessions on high-risk areas
- Verifying bug fixes
- Cross-browser and responsive layout testing
- First-pass execution of new test cases

**Approach:**
- Test cases are documented in `test-cases/` with step-by-step instructions
- Results are recorded in the test execution report
- Screenshots are captured for failures and saved in `screenshots/`

### 3.2 Automated UI Testing (Playwright)

**When used:**
- Regression testing on every PR and deployment
- Smoke testing after every production deploy
- Negative and validation testing where paths are deterministic

**Technology:**
- Playwright ^1.48 with TypeScript
- Page Object Model architecture
- Fixtures for shared setup/teardown
- Centralised test data in `utils/testData.ts`

**Selector strategy priority:**
1. ARIA role selectors: `getByRole('button', { name: 'Sign In' })`
2. Accessible labels: `getByLabel('Email Address')`
3. Text content: `getByText('Proceed to Checkout')`
4. Placeholder: `getByPlaceholder('Enter your email')`
5. `data-testid` (where added to the application)
6. CSS selectors (last resort; only for stable structural elements)

**Configuration:**
- Retries: 1 on CI, 0 locally
- Workers: 2 (to respect Firebase rate limits)
- Timeout: 30s per test
- Base URL: configured via environment variable
- Screenshots: on failure
- Trace: on first retry

### 3.3 API Testing (Postman)

**When used:**
- Verification of both Next.js API routes
- Testing error handling, missing fields, invalid formats
- Can be run independently of the UI

**Technology:**
- Postman collections with pre-request scripts and test assertions
- Newman CLI for CI integration
- Assertions on: HTTP status code, response body structure, field presence, data types, response time

**Coverage areas:**
- `POST /api/verify-payment`: valid reference, missing reference, no secret key configured, Paystack error response
- `POST /api/send-email`: all 4 email types, missing `to` field, invalid email format, missing type-specific data, unsupported type

### 3.4 Performance Testing (k6)

**When used:**
- Before production deployments after significant backend changes
- To establish baseline response time benchmarks
- Not run as part of the standard PR pipeline (resource-intensive)

**Technology:** k6 open-source load testing tool

**Scenarios:**

| Script | Purpose | VUs | Duration |
|---|---|---|---|
| `smoke-test.js` | Verify API works under minimal load | 1 VU | 1 minute |
| `load-test.js` | Simulate expected concurrent users | 10 → 50 VUs | 5 minutes |
| `stress-test.js` | Find the breaking point | 50 → 200 VUs | 10 minutes |

**Acceptance thresholds:**
```javascript
thresholds: {
  http_req_duration: ['p(95)<500'],   // 95th percentile < 500ms
  http_req_failed: ['rate<0.01'],      // Error rate < 1%
}
```

### 3.5 Exploratory Testing

**When used:**
- After major feature delivery
- When automated tests reveal unexpected behaviour
- In high-risk areas (checkout, admin panel, order cancellation)

**Approach:** Time-boxed sessions (60–90 minutes) with a defined charter. Findings documented in `test-cases/exploratory/TC-EXPL.md`.

**Session charters used:**
1. "Explore the checkout flow with different address inputs and currency states"
2. "Explore admin panel access control by attempting to access /admin as a regular user"
3. "Explore order cancellation logic across all 8 order statuses"
4. "Explore search and filter interactions for edge cases (empty results, special characters)"

---

## 4. Test Design Techniques

### 4.1 Equivalence Partitioning (EP)

Applied to input fields with valid/invalid ranges.

| Field | Valid Partition | Invalid Partitions |
|---|---|---|
| Email | `user@domain.com` | `notanemail`, `@domain.com`, `user@` |
| Password | `Password1` (8+ chars, upper, lower, number) | `pass` (too short), `password` (no upper/number), `PASSWORD1` (no lower) |
| Display name | `John Doe` (2–50 chars, letters/spaces) | `J` (too short), 51-char string, `John123` (contains number) |
| Phone | `+2348012345678` | `123` (too short), `abcdefghij` (non-numeric) |
| Cart quantity | 1–10 | 0, 11, negative, non-numeric |

### 4.2 Boundary Value Analysis (BVA)

| Parameter | Min | Min+1 | Max-1 | Max |
|---|---|---|---|---|
| Display name length | 2 chars ✅ | 3 chars ✅ | 49 chars ✅ | 50 chars ✅ |
| Display name (invalid) | 1 char ❌ | — | — | 51 chars ❌ |
| Password length | 8 chars ✅ | 9 chars ✅ | — | — |
| Password (invalid) | 7 chars ❌ | — | — | — |
| Cart quantity | 1 ✅ | 2 ✅ | 9 ✅ | 10 ✅ |
| Cart quantity (invalid) | 0 ❌ | — | — | 11 ❌ |
| Free shipping threshold | ₦99,999 (fee applies) | ₦100,000 (free) | — | — |

### 4.3 State Transition Testing

Applied to the order status lifecycle:

```
[pending] → [confirmed] → [processing] → [shipped] → [out_for_delivery] → [delivered]
    ↓              ↓
[cancelled]   [cancelled]
```

Test cases verify:
- Valid transitions (admin updates status in sequence)
- Cancellation is only allowed from `pending` and `confirmed`
- Cancelled orders cannot be re-activated
- UI correctly reflects each status with appropriate badge color

### 4.4 Decision Table Testing

Applied to checkout validation:

| fullName | phone | address | city | state | Expected |
|---|---|---|---|---|---|
| ✅ | ✅ | ✅ | ✅ | ✅ | Button enabled |
| ❌ | ✅ | ✅ | ✅ | ✅ | Button disabled |
| ✅ | ❌ | ✅ | ✅ | ✅ | Button disabled |
| ✅ | ✅ | ❌ | ✅ | ✅ | Button disabled |
| ✅ | ✅ | ✅ | ❌ | ✅ | Button disabled |
| ✅ | ✅ | ✅ | ✅ | ❌ | Button disabled |

Applied to currency support (Paystack):

| Currency | Supported | Expected Behaviour |
|---|---|---|
| NGN | ✅ | Pay button enabled |
| USD | ✅ | Pay button enabled |
| GHS | ✅ | Pay button enabled |
| ZAR | ✅ | Pay button enabled |
| KES | ✅ | Pay button enabled |
| EUR | ❌ | Alert shown, Pay button disabled |
| GBP | ❌ | Alert shown, Pay button disabled |

---

## 5. Regression Strategy

### 5.1 Regression Triggers

| Event | Regression Scope |
|---|---|
| PR to `main` | Smoke suite (6 tests) |
| Deployment to production | Smoke suite + full auth suite |
| Feature branch merge | Module-specific regression |
| Bug fix | Tests covering the bug area + smoke |

### 5.2 Regression Suite Composition

The smoke regression suite (`tests/regression/smoke.spec.ts`) covers:
1. Homepage loads and products are displayed
2. User can log in with valid credentials
3. Products can be searched
4. Product can be added to cart
5. Cart displays correct item count
6. Orders page loads for authenticated user

---

## 6. Defect Triage Process

1. Tester documents bug in `bug-reports/BUG-XXX.md`
2. Bug is assigned severity and priority
3. Developer acknowledges and moves to `In Progress`
4. Fix is implemented and a test case is created/updated
5. Tester verifies fix on the fix branch
6. Bug is moved to `Verified → Closed`

---

## 7. Quality Gates

| Gate | Criteria | Blocks |
|---|---|---|
| PR merge | Playwright smoke suite passes | Yes |
| Production deploy | No Critical bugs open | Yes |
| Release sign-off | Exit criteria met (see test-plan.md §7) | Yes |

---

## 8. Tools Summary

| Tool | Version | Purpose |
|---|---|---|
| Playwright | ^1.48 | UI automation |
| TypeScript | ^5.0 | Type-safe automation code |
| Postman | Latest | API testing |
| Newman | Latest | CLI API test runner |
| k6 | Latest | Performance testing |
| GitHub Actions | N/A | CI/CD pipeline |
| Sonner (toast) | — | Verifying success/error notifications in tests |

---

## 9. Metrics and Reporting

| Metric | Target |
|---|---|
| Test case execution rate | ≥ 95% |
| Automation pass rate | 100% on smoke; ≥ 90% on full suite |
| Critical bug open rate at release | 0 |
| Mean time to bug report | < 24 hours after discovery |
| Regression suite duration | < 5 minutes |
