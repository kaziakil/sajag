# SAJAG (সজাগ) — Account & History Wireframes (`ACC-001` — Post-MVP / Out of MVP Scope)

| Field | Value |
| --- | --- |
| **Screen ID** | `ACC-001` (Deferred Scope Reference) |
| **PRD Alignment** | `DEC-015`, `DEC-021` (**Anonymous-First Public Checking**) |

---

## 1. Scope Ruling

Per `DEC-015` and `DEC-021`, **public consumer accounts, login, registration, server-side user check history, and profile settings are OUT OF SCOPE for MVP.**
- All public checking (`CHK-001`, `CHK-002`), feedback (`FDB-001`), and reporting (`RPT-001`) work **100% anonymously** with zero registration.
- **No consumer sign-in/registration wireframes are included in MVP** so engineering does not accidentally build unapproved auth flows.

---

## 2. Optional Local-Only Convenience & Future Horizon 2 Note

- **MVP:** Browser session keeps only the current active check result in memory (`Cache-Control: no-store`); navigating away clears sensitive text cleanly.
- **Post-MVP (Horizon 2/3, if ever approved):** Would require explicit opt-in, clear benefit framing, strict separation from anonymous checking, and full *Act No. 63 of 2026* account-deletion controls.
