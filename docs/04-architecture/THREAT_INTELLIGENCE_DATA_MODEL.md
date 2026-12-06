# SAJAG (সজাগ) — Threat Intelligence Data Model

**Date:** 2026-12-06

---

- **Entities:** `intel_sources` (`PhishTank`, `BD_ALLOWLIST`, `MODERATED_COMMUNITY`, `CIRT_ADVISORY`) and `threat_indicators`.
- **Unique Constraint:** `(indicator_type, normalised_value)` prevents duplicate active indicators while preserving historical state transitions in `moderation_actions`.
- **Phone-Number Safeguards (Horizon 2+):** Phone indicators are excluded from public MVP queries (`DEC-015`); when introduced later, they require strict `source_reliability`, SIM-recycling expiration (`expires_at`), and appeal support.
