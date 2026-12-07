# SAJAG — Security, Privacy, Data Protection & Legal Readiness

**Status:** Engineering & Research Readiness (Not a legal opinion or formal penetration-test certification)  
**Last Updated:** `2026-12-07`

---

## 1. Security Findings Register (Directive 007)

| ID | Severity | Affected Component | Description & Remediation | Status |
|---|---|---|---|---|
| `SEC-001` | **High** | `src/app/api/v1/feedback/route.ts`, `src/app/api/v1/intelligence/correction/route.ts` | Missing `Content-Type: application/json` check (`415`), missing `checkRateLimit` (`429`), and unredacted correction explanations. Added strict `Content-Type` enforcement, rate limiting, and `detectAndRedactSensitiveInfo` scrubbing. | **Fixed & Verified** |
| `SEC-002` | **High** | `src/server/preprocessing/sensitive-data.ts`, `src/lib/security/pii-redactor.ts` | BD mobile numbers in Bengali digits (`০১[৩-৯][০-৯]{8}`) and payment card patterns were unredacted; `\b` failed on Bengali Unicode NIDs. Replaced `\b` with Unicode lookarounds `(?<![0-9০-৯])` / `(?![0-9০-৯])`, added Bengali mobile & payment card redaction. | **Fixed & Verified** |
| `SEC-003` | **High** | `src/server/auth/index.ts` | Better Auth `/api/auth/*` lacked explicit built-in rate limiting. Enabled `rateLimit: { enabled: true, window: 60, max: 10 }` alongside `minPasswordLength: 12`, `twoFactor`, `HttpOnly`, `SameSite=lax`, and production `Secure` cookies. | **Fixed & Verified** |
| `SEC-004` | **Medium** | `src/lib/validation/forms.ts` | `isPrivateOrLocalHostname` missed IPv6 ULA/link-local/IPv4-mapped (`fe80:`, `fc00:`, `fd`, `::ffff:`), `metadata.google.internal`, `0.0.0.0`, decimal/hex IPs, and `userinfo` (`user:pass@host`). Hardened `isPrivateOrLocalHostname` and `urlInputSchema`. | **Fixed & Verified** |
| `SEC-005` | **Medium** | `src/app/api/internal/ml/classify/route.ts` | Internal ML endpoint lacked `Content-Type` (`415`) and `checkRateLimit` (`429`) guards ahead of auth check. Added both. | **Fixed & Verified** |

---

## 2. Personal Data Inventory & Retention Schedule

| Data Category | Purpose | Storage | Retention & Deletion | Shared Externally? | ML/Intel Reuse? |
|---|---|---|---|---|---|
| Submitted scam messages / URLs | Real-time check | Ephemeral in-memory; **never** stored raw in `analysis_records` | Immediately discarded after response | **No** (PII-scrubbed errors only) | **No** without explicit opt-in |
| Check metadata (`analysis_records`) | Aggregate metrics & result lookup | PostgreSQL (`analysis_records`, `detection_signals`) | Metadata only (verdict, lang, latency) | **No** | Aggregate stats only |
| User check history (`user_analysis_history`) | Optional user dashboard history | PostgreSQL | Only when `historyPersistence` consented; purged on withdrawal or account deletion | **No** | **No** |
| Scam reports (`scam_reports`) | Moderation & threat verification | PostgreSQL (`redacted_content`) | `purgeAfter` 90 days; PII-redacted before save | **No** (never auto-published) | Only after human verification |
| User accounts & profiles | Auth & preferences | PostgreSQL (Better Auth + `user_profiles`) | Deleted on account deletion request | **No** | **No** |
| Audit & moderation logs | Accountability & non-repudiation | PostgreSQL (`audit_logs`, `moderation_actions`) | Retained per statutory/security audit requirements (non-PII actor UUIDs) | **No** | **No** |
| Partner API usage (`partner_usage_logs`) | Quota metering | PostgreSQL | Request counts & endpoint only; zero raw messages/URLs | **No** | **No** |

*Redaction Limitation:* Pattern-based redaction (`detectAndRedactSensitiveInfo` / `redactSensitiveTokens`) cannot guarantee 100% removal of unstructured names or free-form personal context; SAJAG therefore avoids persisting raw message text altogether for checks and warns users never to submit OTPs, PINs, or passwords.

---

## 3. Bangladesh Legal & Regulatory Readiness Register *(Requires Bangladeshi Legal Counsel Review)*

1. **Personal Data Protection Act (PDPA), 2026** *(Law No. 63 of 2026, enacted April 10, 2026; superseding Ordinance No. 61 of 2025)*:
   - *Applicability:* Applies to entities processing personal data of individuals connected to Bangladesh. Establishes data-subject rights (access, correction, portability, opt-out), purpose limitation, security safeguards, and breach-notification duties.
   - *SAJAG Engineering Alignment:* Purpose-specific consent (`consent_records`, `user_consent_settings`), data export (`/api/v1/dashboard/data/export`), account deletion (`/api/v1/dashboard/data/delete`), and zero raw-text retention on checks.
   - *Open Questions for Legal Counsel:* Confirm transitional enforcement dates, Chief Data Officer (CDO) threshold applicability, and cross-border hosting disclosures (Vercel `sin1` / Neon) under PDPA 2026.
2. **Cyber Protection Act / Cyber Security Act (2026)** *(Law No. 81 of 2026, enacted April 10, 2026; repealing the 2025 Ordinance)*:
   - *Applicability:* Governs cyberspace security, Critical Information Infrastructure, and coordination with NCSA / BIRT / NCERT.
   - *Open Questions for Legal Counsel:* Incident-reporting timelines and safe-harbor terms for public-interest scam-warning publication.
3. **Primary Official Portals:** [Bangladesh Laws (`bdlaws.minlaw.gov.bd`)](https://bdlaws.minlaw.gov.bd/), [BG Press (`dpp.gov.bd`)](http://www.dpp.gov.bd/), [ICT Division (`ictd.gov.bd`)](https://ictd.gov.bd/), [NCSA (`ncsa.gov.bd`)](https://ncsa.gov.bd/).

---

## 4. Vulnerability Disclosure & External Testing Requirements
- **Pre-Launch Requirement:** An independent third-party penetration test against the provisioned staging environment is required before public production release (`Gate E`).
- **Automated Regression:** Run `pnpm test` (`tests/unit/directive-007-security.test.ts` + `tests/unit/security-hardening.test.ts`) and `pnpm audit --audit-level=high --prod` on every PR.
