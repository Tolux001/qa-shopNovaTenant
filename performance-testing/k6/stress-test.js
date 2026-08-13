/**
 * k6 Stress Test — Glamistry API
 *
 * Purpose : Find the breaking point of the API endpoints by ramping virtual
 *           users well beyond normal load and observing degradation.
 *
 * ⚠️  WARNING: Run this ONLY against a local or dedicated test environment.
 *     NEVER run against production. This test is designed to push the system
 *     to and beyond its limits.
 *
 * Scenario:
 *   Stage 1: Ramp 0 → 50 VUs over 2 minutes
 *   Stage 2: Hold at 50 VUs for 2 minutes
 *   Stage 3: Ramp 50 → 100 VUs over 2 minutes
 *   Stage 4: Hold at 100 VUs for 2 minutes
 *   Stage 5: Ramp 100 → 200 VUs over 2 minutes  ← stress zone
 *   Stage 6: Hold at 200 VUs for 1 minute        ← breaking point observation
 *   Stage 7: Ramp down to 0 over 1 minute        ← recovery
 *
 * Total duration: ~12 minutes
 *
 * Thresholds (deliberately relaxed for stress):
 *   p(95) response time < 1000ms
 *   Error rate < 10%
 *
 * Run:
 *   k6 run qa/performance-testing/k6/stress-test.js
 *
 * Observe:
 *   - At which VU count does p(95) exceed 500ms?
 *   - At which VU count does the error rate climb above 1%?
 *   - Does the server recover after load drops?
 */

import http from 'k6/http';
import { check, sleep, group } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// ── Custom metrics ──────────────────────────────────────────────────────────
const errorRate         = new Rate('stress_error_rate');
const p95LatencyTrend   = new Trend('stress_p95_latency', true);

// ── Test configuration ──────────────────────────────────────────────────────
export const options = {
  stages: [
    { duration: '2m', target: 50  },   // Ramp to 50 VUs
    { duration: '2m', target: 50  },   // Hold at 50
    { duration: '2m', target: 100 },   // Ramp to 100
    { duration: '2m', target: 100 },   // Hold at 100
    { duration: '2m', target: 200 },   // Ramp to 200 (stress)
    { duration: '1m', target: 200 },   // Hold at 200
    { duration: '1m', target: 0   },   // Ramp down / recovery
  ],
  thresholds: {
    // Relaxed thresholds for stress testing — system will degrade
    http_req_duration:  ['p(95)<1000'],
    http_req_failed:    ['rate<0.10'],  // Allow up to 10% errors before failing
    stress_error_rate:  ['rate<0.10'],
  },
};

const BASE_URL  = __ENV.BASE_URL || 'http://localhost:3000';
const headers   = { 'Content-Type': 'application/json' };

// ── Main test function ──────────────────────────────────────────────────────
export default function () {
  const iterStart = Date.now();

  group('stress: verify-payment — missing ref', () => {
    const res = http.post(
      `${BASE_URL}/api/verify-payment`,
      '{}',
      {
        headers,
        tags:    { test: 'stress', endpoint: 'verify-payment' },
        timeout: '10s',
      }
    );

    p95LatencyTrend.add(res.timings.duration);

    const ok = check(res, {
      'stress: verify-payment no 500':     (r) => r.status !== 500,
      'stress: verify-payment has body':   (r) => r.body && r.body.length > 0,
    });

    errorRate.add(!ok);
  });

  sleep(0.5);

  group('stress: send-email — invalid email', () => {
    const res = http.post(
      `${BASE_URL}/api/send-email`,
      JSON.stringify({ to: 'invalid', type: 'welcome', data: { displayName: 'Stress' } }),
      {
        headers,
        tags:    { test: 'stress', endpoint: 'send-email' },
        timeout: '10s',
      }
    );

    p95LatencyTrend.add(res.timings.duration);

    const ok = check(res, {
      'stress: send-email no 500':         (r) => r.status !== 500,
      'stress: send-email valid JSON':     (r) => {
        try { JSON.parse(r.body); return true; } catch { return false; }
      },
    });

    errorRate.add(!ok);
  });

  sleep(0.5);
}

// ── Summary report ──────────────────────────────────────────────────────────
export function handleSummary(data) {
  const metrics    = data.metrics;
  const p95        = metrics?.http_req_duration?.values?.['p(95)'] ?? 'N/A';
  const p99        = metrics?.http_req_duration?.values?.['p(99)'] ?? 'N/A';
  const errorRate  = metrics?.http_req_failed?.values?.rate ?? 'N/A';
  const maxVUs     = metrics?.vus_max?.values?.max ?? 'N/A';

  const summary = `
=== GLAMISTRY STRESS TEST SUMMARY ===

Peak Virtual Users : ${maxVUs}
p(95) Response Time: ${typeof p95 === 'number' ? p95.toFixed(2) + 'ms' : p95}
p(99) Response Time: ${typeof p99 === 'number' ? p99.toFixed(2) + 'ms' : p99}
Error Rate         : ${typeof errorRate === 'number' ? (errorRate * 100).toFixed(2) + '%' : errorRate}

Thresholds:
  p(95) < 1000ms   : ${typeof p95 === 'number' ? (p95 < 1000 ? 'PASS ✓' : 'FAIL ✗') : 'N/A'}
  Error rate < 10% : ${typeof errorRate === 'number' ? (errorRate < 0.10 ? 'PASS ✓' : 'FAIL ✗') : 'N/A'}

Full results saved to: reports/stress-test-results.json
======================================
`;

  console.log(summary);

  return {
    'reports/stress-test-results.json': JSON.stringify(data, null, 2),
    stdout: summary,
  };
}
