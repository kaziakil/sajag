# SAJAG (সজাগ) — Known Limitations & Pending Decisions

| Field | Value |
| --- | --- |
| **Document ID** | `PROTO-16` |

---

## 1. Simulated vs. Real Functionality

- **Simulated Only:** Message/URL analysis (`mock-analyzer.ts`), feedback (`mock-reporting.ts`), scam report submission, and `/admin` moderation queue (`mock-admin.ts`) run purely in browser memory with synthetic test data.
- **Not Connected:** Zero Neon PostgreSQL queries, zero Upstash Redis rate limiting, zero Better Auth MFA/RBAC enforcement, and zero live threat-intelligence feeds.
- **Omitted Feature (`INT-001/002`):** Public Verified Threat-Intelligence Directory (`/alerts`) is omitted from the prototype pending owner & legal publication policy sign-off (`DEC-037`).

---

## 2. Decisions Requiring Owner Approval Before Production Frontend

1. **`Gate G2` Brand & UX Sign-Off:** `DEC-026`–`DEC-038` and `DEC-007` (logo *Watchful Lens*, Deep Navy/Teal palette, `Noto Sans Bengali` + `Inter`, unified checker, `10..2,000` char limit).
2. **`F-08` Scope (`DEC-037`):** Confirm whether `/alerts` ships in Phase 3 MVP or Horizon 2.
3. **Preview Deployment:** Requires remote GitHub/Vercel provisioning (`DEC-012`) if an external Vercel Preview link is desired.
