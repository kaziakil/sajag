# Partner Usage and Quota Model — SAJAG

- **Implemented (`checkAndRecordPartnerUsage`, `getPartnerUsageSummary`):**
  - Default daily sandbox quota: `500` requests/day (configurable per org via `dailyQuota`).
  - Tracks `totalRequests`, `succeededRequests`, `failedRequests`, and `lastRequestAt` per `(partnerId, endpoint)` — **never** logging raw messages or URLs.
  - Exceeding quota throws `429 RATE_LIMITED` (`tests/unit/ecosystem-partner.test.ts` verified with `dailyQuota: 5`).
- **Billing:** Not implemented (prohibited in Sprint 25 without separate owner approval).
