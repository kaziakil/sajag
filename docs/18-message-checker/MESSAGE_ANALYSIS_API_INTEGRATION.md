# SAJAG (সজাগ) — Message Analysis API Integration

| Field | Value |
| --- | --- |
| **Document ID** | `MSG-CHK-08` |
| **Endpoint** | `POST /api/v1/analyze/message` (`src/app/api/v1/analyze/message/route.ts`) |

---

## Contract & Current Behaviour

- Validates `Content-Type: application/json` (`415`), rate limit (`429`), JSON syntax (`400`), and `messageInputSchema` (`400`).
- Logs only `{ route, charLength }` (zero raw text).
- Returns `501 DETECTION_ENGINE_PENDING` until the Stage 5 detection engine is implemented.
