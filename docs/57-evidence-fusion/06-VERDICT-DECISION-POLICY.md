# 06 — Verdict Decision Policy

**Work Package:** `ST06-PH23-WP01`  
**Implementation:** [src/server/verdict/policy.ts](../../src/server/verdict/policy.ts)

Enforces the four approved public verdicts (`likely_scam`, `suspicious`, `no_red_flags_found`, `cant_tell`) under `ASSESSMENT_POLICY_VERSION`. Failed, partial-failure, or insufficient-context checks always classify as `cant_tell` — never `no_red_flags_found`. Policy updates require `admin`/`system_operator` RBAC and `reviewed: true`.
