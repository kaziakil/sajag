# SAJAG (সজাগ) — Admin Prototype

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-09` |
| **Route** | `/admin` (`src/app/admin/page.tsx`) + `src/lib/mock-services/mock-admin.ts` |

---

## Implemented Simulated Admin Workspace

- **Clear Prototype Labelling:** Prominent warning banner notes that production requires Better Auth MFA + RBAC and that actions here update local state only.
- **Overview & Queue:** Live counts (`Pending`, `Needs Review`, `Approved`, `Rejected`), status filter pills, search box, and synthetic report list (`rep_sim_001`–`003`).
- **Redacted Detail & Confirmation Dialogs:** Displays PII-redacted content (`[BRAND_MFS]`, `[OTP_MASKED]`, defanged IOCs) and requires a confirmation `Dialog` with a mandatory reason note for **Approve**, **Request Review**, and **Reject**, appending to the visible Simulated Moderation Audit Log.
