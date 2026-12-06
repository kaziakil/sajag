# SAJAG (সজাগ) — Functional Requirements Catalogue

**Date:** 2026-12-06

| ID | Name | Description & Acceptance Criteria | Priority | Journey | Evidence / Risk if Omitted |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **FR-GEN-001** | Bilingual UI & Language Switch | Default Bangla UI with English toggle; `<html lang>` updates cleanly; persistent preference without account. | **Must** | J1–J5 | Bangla-first mandate (`PROJECT_OVERVIEW`) |
| **FR-ANL-001** | Message Analysis Input | Accept Bangla, Banglish, English text (10–2,000 chars); Zod validation; inline errors for empty/oversized input. | **Must** | J1 | `US-01`; prevents invalid/DoS payloads |
| **FR-ANL-002** | In-Memory PII & OTP Redaction | Mask 4–6 digit OTPs, PINs, passwords, and personal phones in-memory before downstream processing or logging. | **Must** | J1, J3 | `LPS-02` (`DRSK-01`); prevents secret leakage |
| **FR-ANL-003** | Four-Verdict & Reason-Code Engine | Return strictly 1 of 4 verdicts (`Likely scam`, `Suspicious`, `No red flags found`, `Can't tell`) + `reason_code`s + limitations + next steps. Never output `"Safe"` or raw %. | **Must** | J1, J2 | `DEC-003`, `RSK-004` |
| **FR-ANL-004** | Decision-Change Feedback | Optional post-result prompt (*"Did this check change or confirm your decision?"* + helpfulness) stored without raw message text. | **Must** | J1, J2 | North-star metric requirement |
| **FR-URL-001** | Static URL Validation & Reputation Check | Normalise URLs (`http`/`https`), check BD brand allowlists, Punycode/lookalike heuristics, `.apk`/shorteners, and cached PhishTank. Degrade to `Can't tell` if feed unavailable. | **Must** | J2 | `US-02`, `LPS-04` |
| **FR-REP-001** | Consent-Gated Scam Reporting | Category selection, explicit non-OTP warning, separate opt-in consent, PII redaction, and `user_reported` queue insertion with acknowledgement ID. | **Should / Must** | J3 | `EVD-007`, `ACT-63-2026` |
| **FR-EDU-001** | Awareness & Recovery Guidance | Scam warning-sign guides and non-judgmental post-scam recovery steps with verified official helplines (`16247`, `16167`, `16236`, `999`, `scamcheck.gov.bd`). | **Must** | J5 | `EVD-002` (>91% loss from delayed reporting) |
| **FR-INT-001** | Verified Intelligence Search & Appeal | Searchable verified-only indicators with status badge, last-reviewed date, and correction/appeal form. | **Should** | J4 | `THREAT_INTELLIGENCE_PUBLICATION_POLICY` |
| **FR-ADM-001** | RBAC Moderation Queue & Audit Log | Better Auth MFA-protected moderator/admin portal to approve, reject, dispute, or expire indicators with immutable audit trail. | **Must** | J6 | `LPS-03`, `LPS-05` |
| **FR-SEC-001** | Rate Limiting & Safe Error Handling | Upstash Redis IP/route rate limiting (`429`), `Cache-Control: no-store` on `/api/v1/analyze/*`, zero stack-trace leaks. | **Must** | All | `LPS-06`, `APPLICATION_SECURITY_REQUIREMENTS` |
