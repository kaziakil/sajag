# SAJAG (সজাগ) — Security Monitoring & Incident Response Plan

**Date:** 2026-12-06

---

## 1. Severity Classification & Ownership

- **Incident Response Owner:** Project Owner (with Technical Lead / Security Lead executing containment).
- **Severity Levels:**
  - **SEV-1 (Critical):** Personal-data/OTP leak, admin account compromise, DB breach, leaked production secret, active SSRF exploit.
  - **SEV-2 (High):** Poisoned threat-intel publication, false public scam accusation, third-party vendor breach, sustained DoS.
  - **SEV-3 (Medium):** Non-sensitive bug, elevated rate-limit hits, temporary external feed outage.

---

## 2. Standard 6-Step Response Procedure

1. **Detect & Classify:** Alert via Sentry, Vercel logs, or user/moderator report.
2. **Contain:** Activate Upstash Redis kill switch (disable affected route/URL fetcher), revoke compromised keys/sessions, or unpublish disputed indicator.
3. **Preserve Evidence:** Snapshot audit logs without exposing PII.
4. **Investigate & Remediate:** Patch root cause, rotate all affected credentials, purge any leaked raw data.
5. **Notify:** Alert Project Owner immediately; follow legal counsel guidance on any notification obligations under *Personal Data Protection Act, 2026* (do **not** invent statutory deadlines or notify externally without owner/legal sign-off).
6. **Post-Mortem:** Record timeline and preventive actions in `docs/12-project-reports/`.
