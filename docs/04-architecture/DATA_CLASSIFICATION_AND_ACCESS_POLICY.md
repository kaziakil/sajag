# SAJAG (সজাগ) — Data Classification & Access Policy

**Date:** 2026-12-06  
**Rule:** Redacted data is **not** automatically anonymous; treat potentially re-identifiable submissions as Confidential until verified clean.

| Classification | Examples | Access Control | Encryption | Analytics / ML Training? |
| :--- | :--- | :--- | :--- | :--- |
| **Public** | `verified` `threat_indicators`, educational guides | Public read | TLS in transit; AES-256 at rest (Neon) | Yes (verified intel) |
| **Internal** | `analysis_records` (metadata), `detection_signals`, `ruleset_versions`, `user_feedback` | Service + Admin read | TLS + Neon at rest | Aggregate analytics only |
| **Confidential** | `scam_reports` (redacted), `consent_records`, `users`, `moderation_actions`, `audit_logs` | Role-gated RBAC (`moderator`/`admin`) | TLS + Neon at rest | Only with **explicit research opt-in** + double PII check |
| **Highly Sensitive** | Raw user submissions (OTPs/PINs/phones), auth tokens/MFA secrets | **Transient in-memory only** (or Better Auth encrypted) | Never logged or persisted raw | **Never** |
