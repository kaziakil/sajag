# SAJAG (সজাগ) — Timestamp & Timezone Standards

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-08` |

---

## UTC Storage & Bangladesh Display

- All operational columns use PostgreSQL `timestamp with time zone` (`TIMESTAMPTZ`) stored in UTC (`defaultNow()`).
- UI formatting layer converts UTC instants to `Asia/Dhaka` (`UTC+06:00`) at render time for moderation and audit views.
