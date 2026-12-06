# SAJAG (সজাগ) — User Account & Authentication Decision

**Date:** 2026-12-06

---

## Comparison of Options

| Option | Friction | Privacy & Trust | Abuse Control | Complexity | Verdict |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **A. Anonymous-First (Recommended for Consumers)** | **Zero** (<30s check) | **Highest** (no PII/history tied to user) | Handled via Upstash Redis rate limiting | **Low** | **Recommended for MVP Consumers** |
| **B. Optional Accounts** | Low for checks, extra UI/support | Moderate (adds account PII under *Act 63*) | Same | Medium | Defer to Horizon 2 |
| **C. Account-Required** | **Fatal** (blocks urgent 30s checks) | Low (deters 88% non-reporters) | Slightly higher | High | **Rejected** |

## Recommendation
- **Public Users:** **Option A (Anonymous-First)** — zero registration for checking, feedback, recovery guidance, and reporting.
- **Moderators & Administrators:** **Better Auth RBAC + mandatory MFA** (`DEC-006` pending compatibility spike) protecting `/admin` and `/api/v1/admin/*`.
