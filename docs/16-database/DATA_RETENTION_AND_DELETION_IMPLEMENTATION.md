# SAJAG (সজাগ) — Data Retention & Deletion Implementation

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-10` |

---

## Retention Mapping

- `analysis_records` & `detection_signals`: 12–24 months metadata only (zero raw text).
- `scam_reports`: `purge_after` timestamp supports scheduled 90-day purge of rejected/closed reports.
- `threat_indicators`: `expires_at` supports automated expiry sweeps (`idx_indicators_expires_at`).
- `moderation_actions`, `audit_logs`, `consent_records`: Protected by `ON DELETE restrict` (retained for legal/compliance auditability; exact statutory retention windows subject to Bangladesh legal counsel sign-off under *Act No. 63 of 2026*).
