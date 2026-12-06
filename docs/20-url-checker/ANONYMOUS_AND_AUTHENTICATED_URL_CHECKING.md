# SAJAG (সজাগ) — Anonymous & Authenticated URL Checking

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-12` |

---

## Access Model

`/check/url` and `POST /api/v1/analyze/url` remain **100% anonymous** (`DEC-015`, `DEC-021`) with `checkRateLimit("analyze_url", clientIp)` abuse protection.
