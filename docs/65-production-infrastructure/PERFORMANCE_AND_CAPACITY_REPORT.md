# Performance and Capacity Report — SAJAG (`v1.0.0-rc.1`)

## 1. Measured Build & Local Suite Baseline (Observed)
- **Next.js Production Build (`pnpm build`):** Compiled in `879ms`, TypeScript `2.1s`, `21/21` static pages generated in `262ms`.
- **Unit/Integration Suite (`pnpm test`):** `35` files, `120` tests completed in `5.73s`.
- **Function Timeout Ceiling (`vercel.json`):** `maxDuration: 15` seconds for `src/app/api/**/*.ts`.

## 2. Capacity Planning Scenarios (Estimates Requiring Live `DEC-012` Staging Load Test)
> [!NOTE]
> Live concurrent load tests against Neon PostgreSQL and Upstash Redis in `sin1` are **Blocked (`DEC-012`)**. The scenarios below are capacity-planning estimates, not measured live production metrics.

| Scenario | Est. Monthly Checks | Est. Peak RPS | Bottleneck Watchlist |
| :--- | :--- | :--- | :--- |
| **Early Pilot** | `1,000 – 5,000` | `< 1 RPS` | Cold start latency on `sin1` |
| **10,000 MAU** | `30,000 – 60,000` | `2 – 5 RPS` | Neon HTTP query concurrency + Upstash REST quota |
| **100,000 MAU** | `300,000+` | `15 – 30 RPS` | Drizzle query indexing, rate-limit budget, Vercel function duration |

## 3. Controlled Failure-Injection Coverage
- Failure-mode unit tests (`tests/unit/system-qa-integration.test.ts`, `tests/unit/operations-observability.test.ts`, `tests/unit/security-hardening.test.ts`) pass (`120/120` total) verifying safe error envelopes and `no-store` behavior when DB env is unconfigured. Live network-timeout injection awaits `DEC-012`.
