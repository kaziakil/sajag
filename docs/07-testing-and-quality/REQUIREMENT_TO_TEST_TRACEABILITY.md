# SAJAG (সজাগ) — Requirement-to-Test Traceability Matrix

**Date:** 2026-12-06

| Req ID | User Story | Acceptance Criteria | Implementation Task(s) | Test Case(s) | Blocked / External Dependency? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FR-GEN-001` | `US-GEN-001` | `AC-GEN-001` | `TASK-HOM-001` | `TEST-A11Y-01` (Playwright + `axe-core`) | No |
| `FR-ANL-001` | `US-ANL-001` | `AC-ANL-001` | `TASK-ANL-004` | `TEST-ANL-01` (Vitest Zod + RTL) | No |
| `FR-ANL-002` | `US-ANL-002` | `AC-ANL-003` | `TASK-ANL-002` | `TEST-SEC-01` (OTP/PIN masking + log check) | No |
| `FR-ANL-003` | `US-ANL-001`, `US-RES-001` | `AC-ANL-002`, `AC-RES-001` | `TASK-ANL-003`, `RES-001`, `EXP-001` | `TEST-ANL-03`, `TEST-RES-01`, `TEST-ADV-01` | Full Banglish recall test awaits real corpus (`EXP-A`) |
| `FR-ANL-004` | `US-FBK-001` | `AC-FBK-001` | `TASK-FBK-001` | `TEST-FBK-01` (API + RTL) | No |
| `FR-URL-001` | `US-URL-001` | `AC-URL-001`, `AC-URL-002` | `TASK-URL-001..003` | `TEST-URL-01`, `TEST-URL-02`, `TEST-SEC-02` | Live PhishTank feed availability |
| `FR-REP-001` | `US-REP-001` | `AC-REP-001`, `AC-REP-002` | `TASK-REP-001` | `TEST-REP-01`, `TEST-REP-02`, `TEST-SEC-03` | Legal counsel consent wording (`Gate B`) |
| `FR-EDU-001` | `US-EDU-001` | `AC-EDU-001` | `TASK-EDU-001` | `TEST-EDU-01` (Playwright smoke) | No |
| `FR-INT-001` | `US-INT-001` | `AC-INT-001` | `TASK-INT-001` | `TEST-INT-01`, `TEST-SEC-04` | `DEC-021` scope confirmation + Appeal SLA |
| `FR-ADM-001` | `US-ADM-001` | `AC-ADM-001` | `TASK-ADM-001`, `ADM-002` | `TEST-ADM-01`, `TEST-SEC-05` | `DEC-006` Better Auth spike |
| `FR-SEC-001` | `US-RES-002` | `AC-RES-002` | `TASK-FND-002`, `QA-002` | `TEST-SEC-03`, External VAPT | External auditor (`Gate G4`) |
