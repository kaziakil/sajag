# SAJAG (সজাগ) — Authorisation & RBAC Security Model

**Date:** 2026-12-06

---

| Role | Public Checks & Help | Submit Report | Triage `scam_reports` | Publish / Dispute `threat_indicators` | Manage Roles & Rules | View `audit_logs` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `anonymous` | Yes | Yes (Consent) | No | No | No | No |
| `read_only_auditor` | Yes | Yes | View Only | View Only | No | Yes |
| `moderator` | Yes | Yes | **Yes** | Escalate (`corroborated`) only | No | Own actions |
| `intel_reviewer` | Yes | Yes | View | **Yes** (`verified`/`disputed`/`expired`) | No | Yes |
| `super_admin` | Yes | Yes | Yes | Yes | **Yes** | Yes |

- **Enforcement Rules:** Server-side RBAC middleware on every `/api/v1/admin/*` route; never trust client-supplied role claims; separation of duties prevents a single `moderator` from both submitting and publishing uncorroborated claims without `intel_reviewer` sign-off.
