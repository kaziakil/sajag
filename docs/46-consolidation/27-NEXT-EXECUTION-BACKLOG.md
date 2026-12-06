# 27 — Next Execution Backlog

| Task ID | Title | Category | Priority | Dependencies |
|---|---|---|---|---|
| **EX-01** | Provision Neon PostgreSQL, Upstash Redis, `BETTER_AUTH_SECRET` & Vercel Staging (`DEC-012`) | **Requires Owner Decision / External** | **P0** | Owner cloud accounts |
| **EX-02** | Apply Drizzle schema migrations to Staging DB & verify `/api/v1/health/ready` + `/api/v1/status` | **Blocked by EX-01** | **P0** | `EX-01` |
| **EX-03** | Build EAS Android Preview `.apk` & execute physical-device Share-to-Check + TalkBack QA | **Blocked by EAS / Android SDK** | **P1** | Expo EAS account or Android SDK |
| **EX-04** | Complete Bangladesh legal counsel review (2025 Ordinances, ToS/Privacy, entity choice) | **Requires Owner Decision** | **P1** | External counsel |
| **EX-05** | Commission independent external penetration test using `docs/34-security/` package | **Requires Owner Decision** | **P1** | `EX-02` (staging URL) |
| **EX-06** | Execute Phase B Closed Beta (30–50 participants) & Baseline Research | **Blocked by EX-02, EX-03, EX-04** | **P1** | Owner approval |
| **EX-07** | Submit `iDEA` / `Mozilla` grant application | **Requires Owner Decision** | **P2** | Entity/individual decision |
