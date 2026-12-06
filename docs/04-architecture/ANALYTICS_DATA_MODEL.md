# SAJAG (সজাগ) — Analytics Data Model

**Date:** 2026-12-06

---

- **`analytics_events`:** `id` (UUID), `event_name` (`homepage_viewed`, `message_check_completed`, `feedback_submitted`, etc.), `ui_lang` (`bn` | `en`), `properties` (`JSONB` — strictly non-PII enums/latencies), `created_at` (`TIMESTAMPTZ` UTC).
- **Prohibited Fields:** Never store raw message text, raw URLs, OTPs, PINs, IPs, or personal identifiers in `analytics_events`.
