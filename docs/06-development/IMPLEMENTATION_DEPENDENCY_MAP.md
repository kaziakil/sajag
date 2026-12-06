# SAJAG (সজাগ) — Implementation Dependency Map

**Date:** 2026-12-06

---

```mermaid
flowchart TD
    G1["Gate G1: PRD, Schema & Tech Spikes"] --> FND["Phase 1: Neon/Upstash + Bangla/EN Shell + PII Redactor"]
    FND --> ANL["Phase 2: Normaliser + Rules + Static URL + 4-Verdict UI + Feedback"]
    FND --> EDU["Phase 2: Recovery Guidance & Official Helplines"]
    G0L["Legal Counsel Review (Act No. 63 of 2026)"] --> REP["Phase 3: Consent-Gated Reporting"]
    D06["DEC-006: Better Auth Spike"] --> ADM["Phase 3: RBAC+MFA Admin & Moderation Queue"]
    REP --> ADM
    ADM --> INT["Phase 3: Verified Intel Directory (if approved)"]
    ANL --> QA["Phase 4: Closed Pilot + Playwright/axe-core + VAPT (Gate G4)"]
    ADM --> QA
    G0L --> QA
    QA --> G5["Gate G5: Public MVP Launch"]
```

## Critical-Path Blockers
1. **Before Phase 1 DB/Auth:** `DEC-006` (Better Auth spike), `DEC-011` (Neon/Vercel region), `DEC-012` (GitHub/Vercel link).
2. **Before Phase 3/4 Real User Data (`Gate B`):** Bangladesh legal counsel review of *Personal Data Protection Act, 2026 (Act No. 63 of 2026)*.
3. **Before Phase 5 Public Launch (`Gate C / G4`):** Independent VAPT/SSRF audit & Lighthouse CI / `axe-core` pass.
