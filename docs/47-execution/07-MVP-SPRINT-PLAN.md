# 07 — MVP Sprint Plan (Prompt 56)

**Work Package:** `ST06-PH13-WP01`  
**Planning Reality:** Core engineering Sprints 0–6 are **already completed** in `v1.0.0-rc.1`. This plan covers the **4 remaining pre-launch execution sprints** (1-week cadence each, 4 weeks total to controlled public launch, running legal/pentest in parallel where dependencies allow).

---

## 1. Sprint Summary Schedule

| Sprint | Focus | Backlog Items | Key Exit Gate |
|---|---|---|---|
| **Sprint 7 (Immediate Next)** | Staging Provisioning (`DEC-012`), DB Migrations & Live Smoke Verification | `EX-01`, `EX-02` | **Gate G1:** Live staging URL passing `/api/health`, Flows 1–4, and rate limits |
| **Sprint 8** | Android EAS `.apk` Build, Physical Device QA & Security Pentest Kickoff | `EX-03`, `EX-05` (start) | **Gate G2:** Preview `.apk` verified on physical Android + pentest underway |
| **Sprint 9** | Phase B Human Pilot (`n = 20–50`), Legal Counsel Review & Pentest Fixes | `EX-04`, `EX-05` (close), `EX-06` | **Gate G3:** Zero Critical/High pentest issues, legal sign-off, pilot report |
| **Sprint 10** | Release Candidate Hardening (`v1.0.0`), Gate G4 Review & Public Launch | `EX-07` | **Gate G4:** Controlled public launch live + 24/7 SRE alert routing |

---

## 2. Parallelism & Critical Path

- **Critical Path:** `EX-01` (`DEC-012` secrets) -> `EX-02` (Staging live) -> `EX-03` (Android `.apk` QA) & `EX-05` (Pentest) -> `EX-06` (Phase B Pilot) -> `EX-07` (Gate G4 Public Launch).
- **Parallel Track:** `EX-04` (Bangladesh legal counsel review of `docs/43-legal/` artifacts) starts immediately in Sprint 7 alongside `EX-01` so legal sign-off does not block Sprint 9.

---

## 3. Sprint Cadence & Ceremonies

- **Sprint Planning (Monday, 45 min):** Confirm environment readiness, assign owners, lock sprint backlog.
- **Mid-Sprint Blocker Check (Wednesday, 15 min):** Verify `DEC-012`, pilot recruitment, and pentest/legal turnaround.
- **Sprint Review & Gate Check (Friday, 45 min):** Demo live staging / `.apk` / pilot metrics against Definition of Done.
