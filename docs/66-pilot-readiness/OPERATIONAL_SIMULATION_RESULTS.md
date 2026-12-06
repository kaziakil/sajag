# Operational Simulation Results — SAJAG (`v1.0.0-rc.1`)

## 1. Automated & Synthetic Rehearsals Executed (Observed)
All automated Vitest & Playwright simulations passed cleanly on the current codebase:
- `tests/unit/pilot-benchmark.test.ts` (`1/1`): Evaluated 10 synthetic Phase A scenarios across Bangla, Banglish, and English messages/URLs plus feedback flow.
- `tests/unit/release-candidate-benchmark.test.ts` (`1/1`): Evaluated independent synthetic holdout set with zero false positives and approved 4-verdict taxonomy.
- `tests/unit/system-qa-integration.test.ts` (`3/3`): Verified end-to-end integration and failure-mode handling.
- `tests/unit/admin-workspace.test.ts` (`4/4`) & `tests/unit/reporting.test.ts`: Verified moderation queue boundaries, duplicate detection, and report lifecycle transitions without auto-publishing unverified intelligence.
- `tests/unit/operations-observability.test.ts` (`3/3`): Verified health/readiness endpoints and safe `503` degradation when DB is unconfigured.

## 2. Live Staging Rehearsals Pending (`DEC-012`)
- **Status:** **Blocked (`DEC-012`)** — Live Neon DB outage drill, live Upstash Redis throttling drill, live Sentry alert firing, and multi-moderator staging queue rehearsal await `DEC-012` staging provisioning.
