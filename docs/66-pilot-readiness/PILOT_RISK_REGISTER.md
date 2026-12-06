# Pilot Risk Register — SAJAG

| Risk ID | Risk (User-Harm Prioritized) | L | I | Existing Safeguard | Additional Mitigation / Response | Residual |
| :--- | :--- | :---: | :---: | :--- | :--- | :--- |
| **PR-01** | False reassurance (`no_red_flags` read as "100% safe") | Med | High | Explicit disclaimer in UI & BN/EN onboarding guides | Track comprehension in Stage B usability tasks; refine copy if needed | Med |
| **PR-02** | User pastes real OTP/PIN/NID during check | High | High | Client warning (`hasLikelySensitiveSecret`) + server `redactSensitiveTokens` | Monitor redaction trigger rates; keep reminder prominent | Low-Med |
| **PR-03** | False accusation against legitimate business | Low | High | Reports enter `pending_review`; `admin` gate before public intel | Fast-track P1 false-positive takedown SOP | Low |
| **PR-04** | Poor Banglish / dialect detection recall | Med | Med | Stratified BN/Banglish/EN benchmark suites | Review Stage B/C false-negative feedback weekly | Med |
| **PR-05** | Live outage / unconfigured Redis bypass in pilot | Med | High | `/api/v1/health/ready`, `BUSINESS_CONTINUITY_PLAN.md` | Gate Stage B on `DEC-012` + Sentry/Upstash monitoring | Blocked (`DEC-012`) |
