/**
 * k6 Load Test — Glamistry API
 *
 * Purpose : Simulate expected concurrent user traffic against both API endpoints.
 *           Validates performance under normal production load.
 *
 * Scenario:
 *   Stage 1: Ramp from 0 → 10 VUs over 1 minute  (warm-up)
 *   Stage 2: Hold at 10 VUs for 2 minutes          (steady state — normal load)
 *   Stage 3: Ramp from 10 → 50 VUs over 1 minute  (peak load)
 *   Stage 4: Hold at 50 VUs for 1 minute           (sustained peak)
 *   Stage 5: Ramp down to 0 over 30 seconds        (cool-down)
 *
 * Total duration: ~5m 30s
 *
 * Thresholds:
 *   p(95) response time < 500ms
 *   p(99) response time < 1000ms
 *   Error rate < 1%
 *
 * Run:
 *   k6 run qa/performance-testing/k6/load-test.js
 *
 * With output:
 *   k6 run --out json=reports/load-test-results.json \
 *           qa/performance-testing/k6/load-test.js
 */

import http from 'k6/http';
import { check, sleep, group } from 'k6';
import { Counter, Rate, Trend } from 'k6/metrics';

// ── Custom metrics ──────────────────────────────────────────────────────────
const successfulValidations = new Counter('successful_validations');
const successfulEmails      = new Counter('successful_emails');
const apiErrors             = new Rate('api_errors');
const endpointLatency       = new Trend('endpoint_latency_ms', true);

// ── Test configuration ──────────────────────────────────────────────────────
export const options = {
  stages: [
    { duration: '1m',  target: 10 },   // Warm-up
    { duration: '2m',  target: 10 },   // Steady state
    { duration: '1m',  target: 50 },   // Ramp to peak
    { duration: '1m',  target: 50 },   // Sustained peak
    { duration: '30s', target: 0  },   // Cool-down
  ],
  thresholds: {
    http_req_duration:  ['p(95)<500', 'p(99)<1000'],
    http_req_failed:    ['rate<0.01'],
    api_errors:         ['rate<0.01'],
  },
};

const BASE_URL        = __ENV.BASE_URL        || 'http://localhost:3000';
const EMAIL_RECIPIENT = __ENV.EMAIL_RECIPIENT || 'qa-load@mailinator.com';
const headers         = { 'Content-Type': 'application/json' };

// ── Test scenarios ──────────────────────────────────────────────────────────
export default function () {

  group('verify-payment endpoint', () => {
    // ── Scenario A: Missing reference → 400 ─────────────────────────────────
    const start = Date.now();
    const res   = http.post(
      `${BASE_URL}/api/verify-payment`,
      JSON.stringify({}),
      { headers, tags: { endpoint: 'verify-payment', scenario: 'missing-ref' } }
    );
    endpointLatency.add(Date.now() - start, { endpoint: 'verify-payment' });

    const ok = check(res, {
      'verify-payment 400 for missing ref':    (r) => r.status === 400,
      'verify-payment response < 500ms':       (r) => r.timings.duration < 500,
      'verify-payment has error in body':      (r) => {
        try { return JSON.parse(r.body).error !== undefined; } catch { return false; }
      },
    });
    if (!ok) apiErrors.add(1);

    // ── Scenario B: Invalid reference → graceful error (not 500) ────────────
    const resInvalid = http.post(
      `${BASE_URL}/api/verify-payment`,
      JSON.stringify({ reference: `LOAD_TEST_FAKE_${__VU}_${__ITER}` }),
      { headers, tags: { endpoint: 'verify-payment', scenario: 'fake-ref' } }
    );

    check(resInvalid, {
      'verify-payment no 500 on fake ref':     (r) => r.status !== 500,
      'verify-payment fake ref response JSON': (r) => {
        try { JSON.parse(r.body); return true; } catch { return false; }
      },
    });

    successfulValidations.add(1);
  });

  sleep(1);

  group('send-email endpoint', () => {
    // ── Scenario A: Invalid email → 400 ─────────────────────────────────────
    const start = Date.now();
    const res   = http.post(
      `${BASE_URL}/api/send-email`,
      JSON.stringify({ to: 'bad-email', type: 'welcome', data: { displayName: 'Load Test' } }),
      { headers, tags: { endpoint: 'send-email', scenario: 'invalid-email' } }
    );
    endpointLatency.add(Date.now() - start, { endpoint: 'send-email' });

    const ok = check(res, {
      'send-email 400 for invalid email':      (r) => r.status === 400,
      'send-email response < 500ms':           (r) => r.timings.duration < 500,
      'send-email error is Invalid email':     (r) => {
        try { return JSON.parse(r.body).error.includes('Invalid email format'); } catch { return false; }
      },
    });
    if (!ok) apiErrors.add(1);

    // ── Scenario B: Unsupported type → 400 ──────────────────────────────────
    const resUnsupported = http.post(
      `${BASE_URL}/api/send-email`,
      JSON.stringify({ to: EMAIL_RECIPIENT, type: 'nonexistent', data: {} }),
      { headers, tags: { endpoint: 'send-email', scenario: 'unsupported-type' } }
    );

    check(resUnsupported, {
      'send-email 400 for unsupported type':   (r) => r.status === 400,
      'send-email unsupported type error msg': (r) => {
        try { return JSON.parse(r.body).error.includes('Unsupported email type'); } catch { return false; }
      },
    });

    successfulEmails.add(1);
  });

  sleep(1);
}

// ── Summary handler ─────────────────────────────────────────────────────────
export function handleSummary(data) {
  return {
    'reports/load-test-summary.json': JSON.stringify(data, null, 2),
  };
}
