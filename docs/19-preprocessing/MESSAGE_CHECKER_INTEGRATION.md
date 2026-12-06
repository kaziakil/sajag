# SAJAG (সজাগ) — Message Checker Integration

| Field | Value |
| --- | --- |
| **Document ID** | `PREP-11` |
| **Route** | `src/app/api/v1/analyze/message/route.ts` |

---

## Integration Flow

1. `/check/message` submits normalised text via `submitMessageCheck()`.
2. `POST /api/v1/analyze/message` validates `Content-Type`, rate limit, JSON, and `messageInputSchema`.
3. `preprocessMessage(parsed.data.text)` runs synchronously in memory.
4. Non-PII operational metadata is logged; honest `501 DETECTION_ENGINE_PENDING` is returned until Stage A detection engine lands.
