# SAJAG (সজাগ) — Seed Data & Test Fixtures

| Field | Value |
| --- | --- |
| **Document ID** | `DB-IMPL-13` |
| **File** | `src/db/fixtures/synthetic-seed.ts` |

---

## Synthetic Fixtures

- Provides `SYNTHETIC_ROLES` (4 RBAC roles), `SYNTHETIC_RULESETS`, `SYNTHETIC_INTEL_SOURCES`, `SYNTHETIC_INDICATORS` (`.invalid` domains only), `SYNTHETIC_CONSENTS`, `SYNTHETIC_ANALYSES`, and `buildSyntheticReport(consentId)`.
- Zero real user messages, zero real phone numbers, and never auto-seeded into production.
