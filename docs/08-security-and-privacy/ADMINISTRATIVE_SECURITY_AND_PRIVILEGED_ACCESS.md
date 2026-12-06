# SAJAG (সজাগ) — Administrative Security & Privileged Access

**Date:** 2026-12-06

---

- **Access Controls:** Dedicated `/admin` routes protected by Better Auth RBAC + mandatory MFA + 8h session expiry + origin checks.
- **High-Risk Actions Requiring Re-Authentication / Owner Approval & Audit Log:**
  - Publishing (`verified`) or withdrawing threat indicators (`intel_reviewer` + audit log)
  - Modifying detection rulesets or promoting ML models (**Project Owner approval**)
  - Granting/revoking `moderator` or `super_admin` roles (`super_admin` + re-auth + audit log)
  - Exporting consented research datasets (`super_admin` + double PII-redaction check + audit log)
- **Least Privilege:** Moderators see redacted `scam_reports` only—no bulk DB export or system configuration access.
