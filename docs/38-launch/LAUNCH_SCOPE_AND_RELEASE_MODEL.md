# Launch Scope and Release Model

| Capability | Launch Classification | Notes |
|---|---|---|
| Public Web Checker (`/check/message`, `/check/url`, `/results/[id]`) | **Publicly Available** | Anonymous checking, 4-verdict framework, PII redaction |
| Public Reporting & Awareness (`/report`, `/learn/*`, `/intelligence`) | **Publicly Available** | Unverified reports isolated; published alerts & guides only |
| User Dashboard (`/dashboard/*`) | **Limited Availability** | Optional account experience; requires `DEC-012` Better Auth/DB |
| Admin Moderation (`/admin/*`) | **Invite-Only (Staff)** | RBAC + separation of duties |
| Android App (`bd.org.sajag.app`) | **Staged Release (Post-Preview QA)** | Internal testing track first, then staged Play Store rollout |
| Screenshot OCR & Outbound Email/Push | **Disabled at Launch / Planned** | Deferred post-MVP (`SCREENSHOT_OCR_FEASIBILITY.md`, `DEC-012`) |
