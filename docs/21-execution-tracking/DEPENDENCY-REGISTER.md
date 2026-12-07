# SAJAG Dependency Register (`DEP-001` – `DEP-017` Reconciled)

| Dep ID | Dependency | Category | Dependent Work | Priority | Status | Availability | Evidence / Blocker |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| `DEP-001` | Approved PRD & MVP scope | Product | All Stages | Critical | **Satisfied** | Confirmed | Locked in `docs/01-governance/` & `docs/76-*` |
| `DEP-002` | Repository & canonical documentation | Technical | All Sprints | Critical | **Satisfied** | Confirmed | `main` @ `86decc9`, `README.md` |
| `DEP-003` | Approved Next.js modular monolith architecture | Technical | Backend/Frontend | Critical | **Satisfied** | Confirmed | `ADR-001`, `pnpm build` (`22/22` static pages) |
| `DEP-004` | Live Neon PostgreSQL provisioning (`DEC-012`) | Technical | Staging & Prod | Critical | **Blocked** | Unconfirmed | `Pool` driver + migrations `0000`+`0001` (`drizzle-kit check` pass); live DB awaits `DEC-012` |
| `DEP-005` | Live Upstash Redis provisioning (`DEC-012`) | Technical | Rate Limiting | High | **Blocked** | Unconfirmed | `limiter.ts` + `PING` readiness ready; live keys await `DEC-012` |
| `DEP-006` | Live Vercel project, domain (`EX-01`) & Sentry/Resend | Technical | Deployment & Ops | Critical | **Blocked** | Unconfirmed | `vercel.json`, `release.yml`, `staging:verify` ready; `VERCEL_TOKEN` awaits `DEC-012` |
| `DEP-007` | Consented real-world Bangladeshi evaluation dataset | Data | Field Eval / ML | High | **Blocked** | Unavailable | Synthetic benchmarks pass; real data awaits Stage B |
| `DEP-008` | Scam taxonomy & annotation guidelines | Data | Rules & Moderation | High | **Satisfied** | Confirmed | `GROUND_TRUTH_AND_ANNOTATION_POLICY.md` |
| `DEP-009` | Approved 4-verdict policy | Product | Results & Detection | Critical | **Satisfied** | Confirmed | `verdict-engine.test.ts` (`7/7`) |
| `DEP-010` | Privacy policy & legal review (`EX-04`) | Privacy / Legal | Public Launch | Critical | **Blocked** | Awaiting Counsel | Technical redaction/deletion ready; counsel sign-off pending |
| `DEP-011` | Authentication & RBAC/MFA policy | Security | User & Admin | Critical | **Satisfied** | Confirmed | `auth-rbac.test.ts` (`3/3`), `assertRole()` |
| `DEP-012` | Security threat model & external pentest (`EX-05`) | Security | Launch Gate `G4` | Critical | **In Progress / Blocked** | Partial | Internal threat model & tests pass; `EX-05` awaits `DEC-012` |
| `DEP-013` | Testing & CI infrastructure | Technical | All Sprints | Critical | **Satisfied** | Confirmed | `.github/workflows/ci.yml`, `153/153` Vitest, `18/18` Playwright E2E |
| `DEP-014` | Android core architecture | Technical | Mobile | Medium | **Satisfied** | Confirmed | `android-app/tests/android-app.test.ts` (`5/5`) |
| `DEP-015` | External URL/threat-intel provider suitability | External | Threat Intel | Medium | **Deferred** | Unconfirmed | Sandbox feed & internal intel verified; 3P feeds deferred |
| `DEP-016` | Pilot participant consent & Gate E approval | Human / Ops | Stage B Pilot | Critical | **Blocked** | Awaiting Approval | Onboarding/consent docs ready (`docs/66-*`) |
| `DEP-017` | Operational support & moderation staffing | Operational | Launch Gate `G5` | High | **Awaiting Confirmation** | Unconfirmed | Runbooks ready (`docs/69-*`); staffing confirmation pending |
