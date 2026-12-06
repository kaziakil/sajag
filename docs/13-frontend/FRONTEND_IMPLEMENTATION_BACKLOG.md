# SAJAG (সজাগ) — Frontend Implementation Backlog

| Field | Value |
| --- | --- |
| **Document ID** | `FE-18` |

---

## Next Stage Feature Integration Backlog (Stage 5)

| ID | Task | Dependency |
| :--- | :--- | :--- |
| `FE-B01` | Connect `CheckerWorkspace` to live `POST /api/v1/analyze/message` & `/url` via `apiRequest` | Stage 5 API routes |
| `FE-B02` | Connect `VerdictCard` feedback (`FDB-001`) to `POST /api/v1/feedback` | Stage 5 API routes |
| `FE-B03` | Connect `/report` (`reportFormSchema`) to `POST /api/v1/reports` | Stage 5 API + PII redactor |
| `FE-B04` | Gate `/admin` (`AdminShell`) behind Better Auth MFA + RBAC middleware | `DEC-006`, `DEC-015` |
| `FE-B05` | Add `/alerts` (`INT-001/002`) if `F-08` is approved for Phase 3 MVP | `DEC-037` |
| `FE-B06` | Execute `UX-20` moderated usability testing & real-device 3G Lighthouse audit | `Gate G2` |
