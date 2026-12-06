# SAJAG (সজাগ) — Abuse Prevention

| Field | Value |
| --- | --- |
| **Document ID** | `MSG-CHK-10` |

---

## Controls

- `POST /api/v1/analyze/message` enforces `checkRateLimit("analyze_message", clientIp)` (`20/60s` policy), `Content-Type: application/json` (`415`), and `2,000` char payload limit (`400`) without invasive browser fingerprinting.
