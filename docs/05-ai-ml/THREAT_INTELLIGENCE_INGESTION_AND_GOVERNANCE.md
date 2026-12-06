# SAJAG (সজাগ) — Threat-Intelligence Ingestion & Governance

**Date:** 2026-12-06

---

## 1. 14-Step Ingestion Lifecycle
`Source Registration` → `Source Validation (License & Provenance)` → `Ingestion` → `Format Validation` → `Normalisation` → `Deduplication` → `Provenance Recording` → `Reliability Tagging` → `Correlation` → `Human Review (Moderator/Intel Reviewer)` → `Approval (verified)` → `Publication` → `90-Day Expiration` → `Dispute / Removal`.

## 2. Source Reliability & Public Safety Rules
- **No Automatic Trust:** Even official or popular feeds carry explicit `source_reliability` tiers and freshness timestamps.
- **Public Exposure Guard:** Public queries only return `verified` indicators—never reporter identities, raw submissions, or `user_reported` accusations.
- **Freshness:** `threat_indicators` track `first_seen_at`, `last_seen_at`, `last_reviewed_at`, and `expires_at` (+90 days).
