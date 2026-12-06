# SAJAG (সজাগ) — Anonymous & Authenticated Submission

| Field | Value |
| --- | --- |
| **Document ID** | `MSG-CHK-06` |

---

## Access Model

Public message checking on `/check/message` is **100% anonymous** (`DEC-015`, `DEC-021`), requiring no login or fake user identities. Abuse protection uses `checkRateLimit("analyze_message", clientIp)` independently of accounts.
