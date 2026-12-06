# SAJAG (সজাগ) — URL Analysis API Integration

| Field | Value |
| --- | --- |
| **Document ID** | `URL-CHK-10` |
| **Endpoint** | `POST /api/v1/analyze/url` (`src/app/api/v1/analyze/url/route.ts`) |

---

## Contract & Behaviour

Validates `Content-Type` (`415`), rate limit (`429`), JSON (`400`), and `urlInputSchema` (`400`), runs static `preprocessUrl()`, logs non-PII operational metadata only, and returns honest `501 DETECTION_ENGINE_PENDING`.
