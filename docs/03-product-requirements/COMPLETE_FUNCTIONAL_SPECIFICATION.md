# SAJAG (সজাগ) — Complete Functional Specification (MVP)

**Date:** 2026-12-06  
**Source of Truth:** `PRODUCT_REQUIREMENTS_DOCUMENT.md` (v1.0 Draft)

---

## 1. Specification Discrepancy Register

| ID | Conflict / Open Item | Affected Docs | Status & Handling |
| :--- | :--- | :--- | :--- |
| **DISC-01** | `DEC-015` deferred public directories, while Prompt 12/13 include a limited verified Threat-Intelligence Directory (`Module H`, `F-08`). | `DECISION_LOG.md`, `PRD` | Scoped strictly to **human-verified domains & patterns only** (no unverified phone numbers); flagged for owner confirmation in `FUNCTIONAL_SPECIFICATION_DECISION_BRIEF.md`. |
| **DISC-02** | `DEC-006` (Better Auth compatibility) and `DEC-008` (external ML/URL host) remain pending Stage 2 spikes. | `TECHNOLOGY_STACK.md` | Specs define abstract auth/URL boundaries without hardcoding unverified provider internals. |

---

## 2. Module Specifications (`Modules A–J`)

### Module A — General Application & Homepage (`FR-GEN-001`, `FR-GEN-002`)
- **Structure:** Responsive header (`SAJAG (সজাগ)`, Nav: Home/Check, Report, Learn, About, optional Intelligence), hero value proposition, tabbed Message/URL checker, emergency recovery banner, 4-verdict explainer, and footer.
- **Language:** Bangla default (`bn`) + English (`en`) switcher updating `<html lang>` and local preference without login.
- **Responsive & Error States:** Mobile-first single column; `404` (`not-found.tsx`) and `error.tsx` fallback without stack traces.

### Module B — Message Analysis (`FR-ANL-001`..`FR-ANL-004`)
- **Input:** Plain text `10–2,000` chars; trims leading/trailing whitespace; rejects empty/whitespace-only (`400`) or >2,000 chars (`400`); rate-limited via Upstash Redis (`429`).
- **Preprocessing & Privacy:** Unicode `NFC` normalisation → URL/phone extraction → script/language detection (`bn`, `banglish`, `en`, `code_mixed`) → **in-memory OTP/PIN/password/phone redaction** before downstream engine invocation. Zero raw logging.
- **Processing & Fallback:** Invokes Stage A deterministic rules + BD allowlists (+ Stage B ML when enabled). If language is unsupported or context <10 meaningful chars or service times out, returns `Can't tell` with `INSUFFICIENT_CONTEXT`.

### Module C — URL Analysis (`FR-URL-001`, `FR-URL-002`)
- **Input:** Normalises `http://` / `https://`, extracts hostname, converts IDN to Punycode, rejects `javascript:`/`data:`/`file:`/`ftp:` schemes and private/loopback IP literals (`127.0.0.1`, `10.x`, `169.254.x`). Max 2,048 chars.
- **Analysis (Reputation-First MVP):** Checks official BD brand allowlists (`bb.org.bd`, `bkash.com`, `nagad.com.bd`, `gov.bd`), Punycode/homoglyph lookalike distance, URL shortener/APK flags, and cached PhishTank lookup. **Never** performs unrestricted server-side browsing. If PhishTank cache is unavailable and no local signal fires, returns `Can't tell` (never treats missing intel as legitimate).

### Module D & E — Verdict, Explanation & Guidance (`FR-RES-001`, `FR-EXP-001`)
- **Strict 4 Verdicts:** `Likely scam`, `Suspicious`, `No red flags found` (must display *"This does not guarantee legitimacy or safety"*), `Can't tell`. Zero `"Safe"` labels or numerical risk percentages.
- **Template Engine:** Maps emitted `reason_code`s (`CREDENTIAL_REQUEST`, `URGENT_PAYMENT_REQUEST`, `BRAND_IMPERSONATION`, `VERIFIED_PHISHING_DOMAIN`, `SUSPICIOUS_URL`, `KNOWN_SCAM_PATTERN`, `CONFLICTING_SIGNALS`, `INSUFFICIENT_CONTEXT`) to vetted Bangla/English templates and action cards.

### Module F — User Feedback (`FR-FBK-001`)
- Post-verdict widget: `decision_outcome` (`changed` | `confirmed` | `unsure`), `helpful` (`boolean`), optional category (`wrong_verdict`, `unclear_explanation`, `technical_issue`) + optional redacted note (≤ 300 chars). User disagreement triggers review queue sampling, never automatic verdict flipping.

### Module G — Scam Reporting (`FR-REP-001`, `FR-REP-002`)
- **Form:** Category select, redacted message/URL, explicit warning (*"Do NOT submit OTPs, PINs, passwords, or full account numbers"*), **unchecked-by-default** research-consent toggle, and duplicate/rate-limit checks. Enters `user_reported` queue (never public).

### Module H — Threat Intelligence Directory *(Phase 3 / Should Have)* (`FR-INT-001`)
- Search verified domains/patterns only (`verified` / `disputed` / `expired`); displays provenance, last-reviewed date, and visible **Correction / Appeal** link. Never displays reporter PII or unverified user reports.

### Module I — Awareness & Education Centre (`FR-EDU-001`)
- Versioned static/MDX Bangla & English guides: MFS/OTP safety, common BD scam patterns, post-interaction recovery steps (`16247`, `16167`, `16236`, `999`, CID, PCSW, `scamcheck.gov.bd`), and FAQs.

### Module J — Administrative & Moderation Dashboard (`FR-ADM-001`..`FR-ADM-003`)
- **Roles:** `super_admin` (user/role mgmt, system config), `moderator` (triage reports, reject/escalate), `intel_reviewer` (verify/publish/dispute/expire indicators), `read_only_auditor` (view queues & audit logs).
- Mandatory MFA + RBAC + immutable audit log on every state-changing action.
