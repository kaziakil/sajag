# Reliability and Performance Report — SAJAG

## 1. Live Pilot Telemetry Status
- **Live Measurement Window:** **Not started (`DEC-012` staging/production provisioning pending)**.
- **Proposed SLOs (from Sprint 18):** `99.5%` availability, `< 2,500 ms` p95 analysis latency, `< 0.5%` 5xx error rate (targets only; not yet measured in live production).

## 2. Verified Baseline Signals
- `/api/v1/health` and `/api/v1/health/ready` pass automated checks (`tests/unit/operations-observability.test.ts`).
- `vercel.json` enforces `maxDuration: 15` on `src/app/api/**/*.ts`.
