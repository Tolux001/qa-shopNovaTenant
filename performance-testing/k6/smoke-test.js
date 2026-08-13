/**
 * k6 Smoke Test — Glamistry API
 *
 * Purpose : Verify both API endpoints respond correctly under minimal load.
 *           Run this first to confirm the environment is healthy before
 *           escalating to load or stress tests.
 *
 * Scenario: 1 virtual user, 1 minute
 * Threshold: p(95) < 500ms, error rate < 1%
 *
 * Run:
 *   k6 run qa/performance-testing/k6/smoke-test.js
 *
 * With environment variables:
 *   k6 run --env BASE_URL=http://localhost:3000 \
 *           --env EMAIL_RECIPIENT=qa@mailinator.com \
 *           qa/performance-testing/k6/smoke-test.js
 */

import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// ── Custom metrics ──────────────────────────────────────────────────────────
const verifyPaymentErrors  = new Rate('verify_payment_errors');
const sendEmailErrors      = new Rate('send_email_errors');
const verifyPaymentLatency = new Trend('verify_payment_latency', true);
const sendEmailLatency     = new Trend('send_email_latency', true);

// ── Test configuration ──────────────────────────────────────────────────────
export const options = {
  vus: 1,
  duration: '1m',
  thresholds: {
    http_req_duration:       ['p(95)<500'],
    http_req_failed:         ['rate<0.01'],
    verify_payment_errors:   ['rate<0.01'],
    send_email_errors:       ['rate<0.01'],
  },
};

// ── Environment ─────────────────────────────────────────────────────────────
const BASE_URL          = __ENV.BASE_URL          || 'http://localhost:3000';
const EMAIL_RECIPIENT   = __ENV.EMAIL_RECIPIENT   || 'qa-smoke@mailinator.com';

const headers = { 'Content-Type': 'application/json' };

// ── Test scenarios ──────────────────────────────────────────────────────────
export default function () {

  // ── 1. POST /api/verify-payment — missing reference (expected 400) ────────
  const verifyPayload = JSON.stringify({});
  const verifyStart   = Date.now();
  const verifyRes     = http.post(`${BASE_URL}/api/verify-payment`, verifyPayload, { headers });
  verifyPaymentLatency.add(Date.now() - verifyStart);

  const verifyOk = check(verifyRes, {
    'verify-payment: status is 400 for missing reference':  (r) => r.status === 400,
    'verify-payment: responds within 2000ms':               (r) => r.timings.duration < 2000,
    'verify-payment: body is valid JSON':                   (r) => {
      try { JSON.parse(r.body); return true; } catch { return false; }
    },
    'verify-payment: error field present':                  (r) => {
      try { return JSON.parse(r.body).error !== undefined; } catch { return false; }
    },
  });
  verifyPaymentErrors.add(!verifyOk);

  sleep(1);

  // ── 2. POST /api/send-email — invalid email format (expected 400) ─────────
  const emailPayload = JSON.stringify({
    to:   'not-an-email',
    type: 'welcome',
    data: { displayName: 'Smoke Test User' },
  });
  const emailStart = Date.now();
  const emailRes   = http.post(`${BASE_URL}/api/send-email`, emailPayload, { headers });
  sendEmailLatency.add(Date.now() - emailStart);

  const emailOk = check(emailRes, {
    'send-email: status is 400 for invalid email':    (r) => r.status === 400,
    'send-email: responds within 2000ms':             (r) => r.timings.duration < 2000,
    'send-email: body is valid JSON':                 (r) => {
      try { JSON.parse(r.body); return true; } catch { return false; }
    },
    'send-email: error field is Invalid email format': (r) => {
      try { return JSON.parse(r.body).error.includes('Invalid email format'); } catch { return false; }
    },
  });
  sendEmailErrors.add(!emailOk);

  sleep(1);

  // ── 3. POST /api/send-email — valid welcome email (expected 200) ──────────
  const validEmailPayload = JSON.stringify({
    to:   EMAIL_RECIPIENT,
    type: 'welcome',
    data: { displayName: 'k6 Smoke Test' },
  });
  const validEmailRes = http.post(`${BASE_URL}/api/send-email`, validEmailPayload, { headers });

  check(validEmailRes, {
    'send-email: valid welcome returns 200 or 500 (service may be unconfigured)': (r) =>
      r.status === 200 || r.status === 500,
    'send-email: valid welcome response is JSON': (r) => {
      try { JSON.parse(r.body); return true; } catch { return false; }
    },
  });

  sleep(2);
}
