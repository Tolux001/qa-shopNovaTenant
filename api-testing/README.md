# API Testing — Glamistry E-Commerce

## Overview

This directory contains Postman collections and environments for testing the two Next.js API routes exposed by the Glamistry platform.

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/verify-payment` | POST | Verifies a Paystack payment reference against the Paystack API |
| `/api/send-email` | POST | Sends transactional emails via the Resend service (4 types) |

---

## Test Coverage

### `/api/verify-payment` (5 tests)

| ID | Test | Expected |
|---|---|---|
| TC-API-001 | Valid Paystack reference | 200 + `success` field |
| TC-API-002 | Missing reference (`{}`) | 400 + "Payment reference is required" |
| TC-API-003 | Null reference | 400 + error |
| TC-API-004 | Fake/invalid reference | No 500 crash — graceful error |
| TC-API-005 | Wrong HTTP method (GET) | 405 Method Not Allowed |

### `/api/send-email` (10 tests)

| ID | Test | Expected |
|---|---|---|
| TC-API-006 | Valid welcome email | 200 + `success: true` |
| TC-API-007 | Valid order-confirmation | 200 + `success: true` |
| TC-API-008 | Valid status-update | 200 + `success: true` |
| TC-API-009 | Missing `to` field | 400 + field error |
| TC-API-010 | Invalid email format in `to` | 400 + "Invalid email format" |
| TC-API-011 | Missing `type` field | 400 + field error |
| TC-API-012 | Unsupported type value | 400 + "Unsupported email type" |
| TC-API-013 | Welcome — missing `displayName` | 400 + data error |
| TC-API-014 | Order-confirmation — missing `order` | 400 + data error |
| TC-API-015 | Empty body `{}` | 400 + error |

---

## Assertions Applied to Every Test

- HTTP status code (exact match)
- Response body is valid JSON
- `error` or `success` field presence and type
- Error message content (partial match)
- Response time < 2000ms

---

## Setup

### Option A — Postman GUI

1. Open Postman
2. Click **Import** → select `collections/glamistry-api.postman_collection.json`
3. Click **Import** → select `environments/glamistry-local.postman_environment.json`
4. Select **Glamistry Local** as the active environment in the top-right dropdown
5. Update `TEST_PAYSTACK_REFERENCE` with a real Paystack test reference (from the Paystack dashboard)
6. Update `TEST_EMAIL_RECIPIENT` with a test mailbox you can monitor
7. Run the collection: **Collection → Run**

### Option B — Newman CLI (recommended for CI)

```bash
# Install Newman
npm install -g newman newman-reporter-htmlextra

# Run all tests
newman run api-testing/collections/glamistry-api.postman_collection.json \
  -e api-testing/environments/glamistry-local.postman_environment.json \
  --reporters cli,htmlextra \
  --reporter-htmlextra-export reports/newman-api-report.html

# Run only send-email tests
newman run api-testing/collections/glamistry-api.postman_collection.json \
  -e api-testing/environments/glamistry-local.postman_environment.json \
  --folder "POST /api/send-email"
```

---

## Environment Variables

| Variable | Description | Safe to commit? |
|---|---|---|
| `BASE_URL` | Application URL (default: `http://localhost:3000`) | ✅ Yes |
| `TEST_EMAIL_RECIPIENT` | Disposable test mailbox for email tests | ✅ Yes |
| `TEST_PAYSTACK_REFERENCE` | A test transaction reference from Paystack | ✅ Yes (test only) |

> **Never** add `PAYSTACK_SECRET_KEY` or `RESEND_API_KEY` to this file. Those belong in platform environment variables only.

---

## Pre-requisites

- Application must be running at `BASE_URL`
- For `/api/verify-payment` tests: Paystack must be configured with test keys in the application `.env`
- For `/api/send-email` tests: Resend API key must be configured in the application `.env`

---

## Interpreting Results

**All green:** Both API routes are handling valid and invalid requests correctly.

**TC-API-001 fails:** Paystack key not configured or test reference is invalid.

**TC-API-006/007/008 fail:** Resend API key not configured, or email service is unreachable.

**TC-API-002 to TC-API-005 fail:** Input validation broken — server is not returning 400 for bad requests.
