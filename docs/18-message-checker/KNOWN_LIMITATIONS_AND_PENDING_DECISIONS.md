# SAJAG (সজাগ) — Known Limitations & Pending Decisions

| Field | Value |
| --- | --- |
| **Document ID** | `MSG-CHK-14` |

---

## Limitations & Pending Decisions

- **Detection Engine Pending:** `POST /api/v1/analyze/message` returns honest `501 DETECTION_ENGINE_PENDING` until Stage 5/Prompt 29+ connects the Stage A rule engine.
- **Upstash Redis Provisioning (`DEC-012`):** Live `429` rate-limit enforcement uses `unconfigured_bypass` locally until Upstash credentials are set.
- **Message Length Confirmation (`DEC-036`):** `10..2,000` chars awaits final owner confirmation.
