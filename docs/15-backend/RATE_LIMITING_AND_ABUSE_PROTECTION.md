# SAJAG (সজাগ) — Rate Limiting & Abuse Protection

| Field | Value |
| --- | --- |
| **Document ID** | `BE-10` |
| **File** | `src/server/rate-limit/limiter.ts` |

---

## Upstash Redis Rate-Limit Foundation

- Defines `RATE_LIMIT_POLICIES` for `analyze_message` (`20/60s`), `analyze_url` (`20/60s`), `reports` (`5/300s`), `feedback` (`15/60s`), and `admin` (`60/60s`).
- `checkRateLimit(policyKey, identifier)` uses Upstash Redis REST (`incr` + `expire`) when configured, and degrades safely (`unconfigured_bypass`) when Redis credentials are absent in local dev/test.
