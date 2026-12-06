# Pilot Go / No-Go Checklist — SAJAG (`v1.0.0-rc.1`)

| Gate | Assessment Criteria | Status | Rationale |
| :--- | :--- | :---: | :--- |
| **Gate A — Product Readiness** | Core journeys, 4-verdict UX, safe failure states, BN/EN UI, `120/120` unit + `12/12` E2E | **Passed** | All codebase journeys and builds verified |
| **Gate B — Detection Readiness** | Stratified BN/Banglish/EN evaluation plan, ground-truth policy, synthetic benchmarks pass | **Passed** | `pilot-benchmark.test.ts` & `release-candidate-benchmark.test.ts` pass |
| **Gate C — Security & Privacy Readiness** | Headers, RBAC/MFA, PII redaction, `0` prod vulns; **however `EX-04` legal & `EX-05` pentest pending** | **Blocked** | Code controls verified; external `EX-04` & `EX-05` required before external Stage B |
| **Gate D — Operational Readiness** | CI/CD & runbooks ready; **however live `DEC-012` staging, monitoring & restore drill pending** | **Blocked** | Requires `DEC-012` Neon/Upstash/Vercel/Sentry provisioning |
| **Gate E — Governance Readiness** | Scope, consent, onboarding & ethics docs ready; **awaiting explicit owner approval** | **Blocked** | Owner sign-off required before recruiting or activating pilot |

## Final Recommendation
- **External Pilot (Stages B–D):** **NO-GO** until `DEC-012`, `EX-04`, `EX-05`, and owner approval (Gate E) are satisfied.
- **Internal Rehearsal (Stage A):** **READY TO PROCEED** immediately once `DEC-012` staging is provisioned.
