# Bangladesh Legal Review Checklist — SAJAG (`EX-04` Preparation)

> [!NOTE]
> SAJAG engineering has prepared technical privacy/security controls, public legal pages (`/privacy`, `/terms`), and this checklist. **Formal legal compliance sign-off (`EX-04`) is NOT claimed** and remains pending qualified Bangladesh legal counsel review.

## 1. Statutory & Regulatory Areas for Counsel Review (`EX-04`)
| Area | Technical Control Implemented | Legal Counsel Verification Needed | Status |
| :--- | :--- | :--- | :--- |
| **Personal Data & Privacy** | Redaction of NID/PIN/OTP (`redactSensitiveTokens`), export/delete APIs, `/privacy` notice | Review alignment with Bangladesh Cyber Security Act 2023 & Personal Data Protection expectations | Blocked (`EX-04`) |
| **User-Generated Scam Reports** | Moderation queue (`pending_review`), no auto-publication of unverified accusations | Review defamation / intermediary safe-harbor wording in `/terms` and public threat-intel disclaimers | Blocked (`EX-04`) |
| **MFS & Brand Impersonation References** | Neutral factual verdict language ("shows signs of impersonation") vs. legal accusations | Confirm disclaimer language for bKash/Nagad/Rocket/bank lookalike warnings | Blocked (`EX-04`) |
| **Law Enforcement / CERT Escalation** | Admin audit trail (`src/server/admin/audit.ts`), threat-intel provenance | Define lawful disclosure & BGD e-GOV CIRT / BTRC coordination SOP | Blocked (`EX-04`) |
