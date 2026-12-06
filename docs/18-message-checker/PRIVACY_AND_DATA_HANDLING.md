# SAJAG (সজাগ) — Privacy & Data Handling

| Field | Value |
| --- | --- |
| **Document ID** | `MSG-CHK-09` |

---

## Privacy Guarantees

- Zero `localStorage` persistence of submitted messages.
- Zero raw message text in server logs (`POST /api/v1/analyze/message` logs only `charLength`).
- `Cache-Control: no-store` on all API responses.
