# SAJAG (সজাগ) — Screen, API & Requirements Traceability

| Field | Value |
| --- | --- |
| **Document ID** | `WF-18` |
| **API Baseline** | [API_FUNCTIONAL_SPECIFICATION.md](file:///Users/kazi/Projects/SAJAG/docs/04-architecture/API_FUNCTIONAL_SPECIFICATION.md) |

---

## Complete Screen-to-API-to-Requirement Matrix

| Screen ID | Route | Scope | Req / Story | API Dependency | Auth / Data Sensitivity |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `PUB-001` / `CHK-001` | `/` | **MVP** | `FR-ANL-001`, `FR-ANL-002` | `POST /api/v1/analyze/message` | Anonymous; `no-store`; in-memory PII redaction |
| `CHK-002` | `/?mode=url` | **MVP** | `FR-URL-001`, `NFR-SEC-01` | `POST /api/v1/analyze/url` | Anonymous; `no-store`; SSRF-safe static check |
| `RES-001`–`004` | Inline `/` | **MVP** | `FR-ANL-003`, `NFR-A11-01` | Response from `/analyze/*` | Anonymous; never `"Safe"` or `%` |
| `FDB-001` | Inline `/` | **MVP** | North-Star metric | `POST /api/v1/feedback` | Anonymous; `note <= 300`, OTP/PIN masked |
| `RPT-001` / `002` | `/report` | **MVP** | `FR-REP-001` | `POST /api/v1/reports` | Anonymous; requires `consent_moderation: true` |
| `LRN-001` / `002` | `/learn*` | **MVP** | `FR-EDU-001` | Static / ISR MDX *(no `/api/v1/guidance` needed)* | Public static |
| `TRS-001`–`004` | `/about`, `/privacy` | **MVP** | `NFR-PRV-01` | Static | Public static |
| `INT-001` / `002` | `/alerts*` | **Phase 3 (`Should Have`)** | `FR-INT-001` (`F-08`) | `GET /api/v1/intelligence?q=...` | Public verified-only IOCs |
| `ADM-001`–`008` | `/admin/*` | **MVP (Phase 2)** | `FR-ADM-001` | Admin RBAC endpoints (Better Auth MFA) | Staff MFA + RBAC; redacted PII |
| `ACC-001` | — | **Post-MVP** | `DEC-015`, `DEC-021` | None in MVP | Deferred |

### Reconciled API & Spec Notes
- `/api/v1/results/{id}`, `/api/v1/guidance`, and `/api/v1/trends` from general industry examples are **not** in SAJAG's approved `API_FUNCTIONAL_SPECIFICATION.md` (`Cache-Control: no-store` prevents public result-by-ID lookup; `/learn` uses static/ISR).
- **Length Discrepancy (`WF-DISC-01`):** Prompt 18 `UX-06` noted `5..4,000` chars, whereas approved `API_FUNCTIONAL_SPECIFICATION.md` specifies `10..2,000` chars. Wireframes provisionally follow `10..2,000` (`API_FUNCTIONAL_SPECIFICATION.md`) pending owner confirmation.
