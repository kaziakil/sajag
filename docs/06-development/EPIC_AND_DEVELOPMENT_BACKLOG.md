# SAJAG (সজাগ) — Epic & Development Backlog (MVP)

**Date:** 2026-12-06  
*(14 Epics, 22 focused, independently testable tasks. Effort estimates are provisional pending Stage 4 architecture lock.)*

| Task ID | Epic | Task Title | Priority | Est. Effort | Dependencies | Acceptance / Test Refs | Phase |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- | :---: |
| **TASK-FND-001** | `EPIC-01` Foundation | Provision Neon/Upstash & Drizzle schema migrations | **Must** | Prov: M | `DEC-011`, `DEC-012` | `Gate G1`, `TEST-DB-01` | Phase 1 |
| **TASK-FND-002** | `EPIC-01` Foundation | Configure Upstash Redis rate-limit middleware | **Must** | Prov: S | `TASK-FND-001` | `FR-SEC-01`, `TEST-SEC-03` | Phase 1 |
| **TASK-HOM-001** | `EPIC-02` Homepage & Nav | Build responsive Bangla/EN shell & language switcher | **Must** | Prov: S | `Gate G2` | `FR-GEN-001`, `AC-GEN-001` | Phase 1 |
| **TASK-ANL-001** | `EPIC-03` Message Analysis | Implement Unicode `NFC` + Banglish normaliser | **Must** | Prov: S | None | `TEST-ANL-02`, `TEST-ADV-01` | Phase 2 |
| **TASK-ANL-002** | `EPIC-03` Message Analysis | Implement in-memory OTP/PIN/phone PII redactor | **Must** | Prov: S | None | `FR-ANL-002`, `AC-ANL-003`, `TEST-SEC-01` | Phase 1 |
| **TASK-ANL-003** | `EPIC-03` Message Analysis | Implement Stage A deterministic BD scam rules engine | **Must** | Prov: M | `TASK-ANL-001` | `BR-RES-003`, `TEST-ANL-03` | Phase 2 |
| **TASK-ANL-004** | `EPIC-03` Message Analysis | Build `POST /api/v1/analyze/message` & UI checker | **Must** | Prov: M | `TASK-ANL-002..003` | `AC-ANL-001`, `AC-ANL-002` | Phase 2 |
| **TASK-URL-001** | `EPIC-04` URL Analysis | Implement URL normaliser, Punycode & RFC1918/scheme blocker | **Must** | Prov: S | None | `BR-URL-001`, `TEST-URL-01`, `TEST-SEC-02` | Phase 2 |
| **TASK-URL-002** | `EPIC-04` URL Analysis | Implement BD brand allowlist + cached PhishTank lookup | **Must** | Prov: M | `TASK-URL-001` | `AC-URL-002`, `TEST-URL-02` | Phase 2 |
| **TASK-URL-003** | `EPIC-04` URL Analysis | Build `POST /api/v1/analyze/url` & UI URL checker | **Must** | Prov: S | `TASK-URL-002` | `FR-URL-001`, `AC-URL-002` | Phase 2 |
| **TASK-RES-001** | `EPIC-05` Verdict Engine | Implement 4-verdict evidence aggregator (`no "Safe"`) | **Must** | Prov: M | `TASK-ANL-003`, `URL-002` | `BR-RES-001..004`, `AC-RES-001` | Phase 2 |
| **TASK-EXP-001** | `EPIC-06` Explanations | Build Bangla/EN `reason_code` template & action card UI | **Must** | Prov: M | `TASK-RES-001` | `FR-EXP-001`, `AC-RES-001` | Phase 2 |
| **TASK-FBK-001** | `EPIC-07` Feedback | Build `POST /api/v1/feedback` & North-Star UI widget | **Must** | Prov: S | `TASK-EXP-001` | `FR-ANL-004`, `AC-FBK-001` | Phase 2 |
| **TASK-EDU-001** | `EPIC-10` Awareness | Build Bangla/EN recovery help & helpline pages (`16247`, `999`) | **Must** | Prov: S | `Gate G2` | `FR-EDU-001`, `AC-EDU-001` | Phase 2 |
| **TASK-REP-001** | `EPIC-08` Reporting | Build `POST /api/v1/reports` with consent gate & redaction | **Should/Must** | Prov: M | `TASK-FND-001`, `ANL-002`, Legal | `AC-REP-001`, `AC-REP-002` | Phase 3 |
| **TASK-ADM-001** | `EPIC-11` Admin & Mod | Configure Better Auth RBAC + mandatory MFA for `/admin` | **Must** | Prov: M | `DEC-006` spike | `FR-ADM-001`, `AC-ADM-001`, `TEST-SEC-05` | Phase 3 |
| **TASK-ADM-002** | `EPIC-11` Admin & Mod | Build moderation queue UI, state transitions & audit log | **Must** | Prov: L | `TASK-ADM-001`, `REP-001` | `WF-REP-001`, `AC-ADM-001` | Phase 3 |
| **TASK-INT-001** | `EPIC-09` Intel Directory | Build verified-only `/intelligence` search & appeal flow | **Should** | Prov: M | `TASK-ADM-002`, `DEC-021` | `AC-INT-001`, `TEST-SEC-04` | Phase 3 |
| **TASK-PRV-001** | `EPIC-12` Privacy/Legal | Publish Bangla/EN Privacy Policy, Terms & Consent pages | **Must** | Prov: S | Legal Counsel (`Gate B`) | `Gate B` readiness | Phase 4 |
| **TASK-ANA-001** | `EPIC-13` Analytics | Integrate PII-free event tracking & Sentry scrubbing | **Must** | Prov: S | `TASK-FND-001` | `ANALYTICS_EVENT_SPECIFICATION` | Phase 3 |
| **TASK-QA-001** | `EPIC-14` Release QA | Execute Playwright E2E, `axe-core` & Lighthouse CI gates | **Must** | Prov: M | Phase 2–3 | `NFR-PRF-01`, `NFR-A11-01` | Phase 4 |
| **TASK-QA-002** | `EPIC-14` Release QA | Coordinate external VAPT / SSRF audit before public launch | **Must** | Prov: Ext | Phase 3 | `Gate G4`, `Gate C` | Phase 4 |
