# Reusable Partner Onboarding Process — SAJAG

## 10-Step Standard Process (Human-Gated)
1. Partner Qualification *(Human)*
2. Use-Case Discovery *(Human)*
3. Technical Assessment *(Human + `/developers`)*
4. Security & Privacy Review *(Human + Questionnaire)*
5. Commercial / Pilot Scope *(Human + Owner Approval)*
6. Sandbox Provisioning *(Automatable via `registerSandboxPartner` once DB-backed)*
7. Integration Development *(Partner)*
8. Automated Acceptance Suite *(Automated `ecosystem-partner.test.ts` pattern)*
9. Limited Pilot *(Owner-Approved)*
10. Post-Pilot Review / Termination *(Human + `terminateSandboxPartner`)*

Production credentials are **never** issued automatically.
