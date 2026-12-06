# Public Product Readiness Assessment — SAJAG (`v1.0.0-rc.1`)

*(Evaluated separately from Institutional Readiness per Workstream M)*

| Area | Classification | Evidence / Remaining Gate |
| :--- | :---: | :--- |
| UX, Bangla/English UI & Awareness | **Ready** | `21/21` static pages, Playwright E2E (`12/12`), `awareness.test.ts` |
| Detection & Verdict Safety | **Conditionally ready** | `31/31` synthetic tests pass; Stage B field FPR/FNR pending |
| Reporting & Moderation Code | **Ready** | `reporting.test.ts`, `admin-workspace.test.ts` pass |
| Privacy & Code Security | **Conditionally ready** | `7/7` security/RBAC tests, `0` prod vulns; `EX-04` & `EX-05` pending |
| Live Hosting, Monitoring & Support | **Blocked** | `DEC-012` provisioning & Owner `Gate E` / `Gate G4` pending |

**Public Readiness Verdict:** **`Conditionally ready`** (Ready for `DEC-012` Stage A rehearsal; **Blocked** from public launch until `DEC-012`, `EX-01`, `EX-04`, `EX-05`, Stage B validation, and `Gate G4` owner approval).
