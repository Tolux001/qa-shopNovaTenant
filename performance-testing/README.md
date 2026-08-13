# Performance Testing — Glamistry API

## Overview

k6 load tests targeting the two Glamistry API endpoints. Tests are structured as a three-tier pyramid: smoke (sanity), load (normal traffic), and stress (breaking point).

**Endpoints under test:**
- `POST /api/verify-payment`
- `POST /api/send-email`

> **Important:** All k6 tests target input validation paths (400 responses) by default. This avoids real Paystack charges and real email delivery during performance testing. The server's parsing, validation, and error-handling code is exercised under load without triggering external service calls.

---

## Test Scripts

| Script | Scenario | VUs | Duration | Purpose |
|---|---|---|---|---|
| `smoke-test.js` | Smoke | 1 | 1 min | Verify environment is healthy |
| `load-test.js` | Normal load | 10 → 50 | ~5.5 min | Validate under expected traffic |
| `stress-test.js` | Stress | 50 → 200 | ~12 min | Find degradation and breaking point |

---

## Acceptance Thresholds

| Metric | Smoke | Load | Stress |
|---|---|---|---|
| `http_req_duration p(95)` | < 500ms | < 500ms | < 1000ms |
| `http_req_duration p(99)` | — | < 1000ms | — |
| `http_req_failed rate` | < 1% | < 1% | < 10% |

---

## Installation

```bash
# macOS (Homebrew)
brew install k6

# Windows (winget)
winget install k6 --source winget

# Windows (Chocolatey)
choco install k6

# Linux
sudo gpg -k
sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg \
  --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" \
  | sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update
sudo apt-get install k6

# Docker
docker run --rm -i grafana/k6 run - < smoke-test.js
```

Full installation guide: https://k6.io/docs/get-started/installation/

---

## Running Tests

Ensure the application is running at `BASE_URL` before executing any test.

```bash
# 1. Smoke test — run first to verify environment
k6 run qa/performance-testing/k6/smoke-test.js

# With custom base URL
k6 run --env BASE_URL=http://localhost:3000 qa/performance-testing/k6/smoke-test.js

# 2. Load test — normal traffic simulation
k6 run qa/performance-testing/k6/load-test.js

# With JSON output for later analysis
k6 run --out json=qa/reports/load-test-raw.json qa/performance-testing/k6/load-test.js

# 3. Stress test — ⚠️ local/staging only
k6 run qa/performance-testing/k6/stress-test.js
```

---

## Output

Each script produces a summary to stdout. The load and stress tests also write JSON results:

```
reports/load-test-summary.json   ← Full k6 metrics object
reports/stress-test-results.json ← Full k6 metrics object
```

### Sample Smoke Output

```
✓ verify-payment: status is 400 for missing reference
✓ verify-payment: responds within 2000ms
✓ verify-payment: body is valid JSON
✓ verify-payment: error field present
✓ send-email: status is 400 for invalid email
✓ send-email: responds within 2000ms
✓ send-email: body is valid JSON
✓ send-email: error is Invalid email format

http_req_duration............: avg=12ms  min=8ms  med=11ms  max=45ms  p(90)=18ms  p(95)=22ms
http_req_failed..............: 0.00%  ✓ 0  ✗ 36
```

---

## Interpreting Results

| Observation | Likely cause |
|---|---|
| p(95) > 500ms at low VU count | Application server bottleneck or Firebase cold start |
| Error rate spikes after 50 VUs | Firebase rate limits on reads/writes |
| Timeouts at 100+ VUs | Node.js event loop saturation on the Next.js server |
| Errors on `/api/send-email` only | Resend API rate limiting |

---

## What Is NOT Tested

- Paystack live payment processing (would generate real charges)
- Firestore read/write throughput (would exhaust quota)
- Frontend rendering performance (k6 is not a browser tool — use Lighthouse/WebPageTest for that)
- Real email delivery throughput (Resend rate limits vary by plan)
