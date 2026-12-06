# SAJAG (সজাগ) — Database Transaction Standards

| Field | Value |
| --- | --- |
| **Document ID** | `BE-12` |

---

## Transaction & Consistency Rules

- **When Transactions Apply:** Multi-table writes (e.g., promoting a moderated report to `threat_indicators` + writing `audit_logs`) must execute inside a single `db.transaction(...)` block.
- **Conflict Handling:** Unique constraint violations (`uq_indicator_type_val`) map cleanly to idempotent upsert or `409` conflict errors without partial writes.
- **No Premature Queues:** Avoid distributed transactions or unnecessary message brokers in MVP; use Vercel Cron / idempotent state transitions for scheduled expiry.
