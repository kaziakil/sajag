# Pilot Completion and Expansion Recommendation — SAJAG

## 1. Current Recommendation: **PAUSE / HOLD EXTERNAL EXPANSION**
- **Decision:** Do **not** activate Stage B Closed Alpha or expand to Stages C–D yet.
- **Reason:** Sprint 19 critical gates **Gate C** (`EX-04` legal review, `EX-05` external pentest), **Gate D** (`DEC-012` live Neon/Upstash/Vercel/Sentry staging & isolated restore drill), and **Gate E** (explicit owner approval) remain open.

## 2. Exact Requirements to Unlock Stage A Live & Stage B Closed Alpha
1. **Provision `DEC-012`:** Bind Neon (`sin1`), Upstash (`sin1`), Vercel Staging/Production, Sentry, and Resend; verify `/api/v1/health/ready` and run isolated Neon restore test.
2. **Complete Stage A Live Rehearsal:** Execute all 14 synthetic journeys and failure drills in `DEC-012` staging.
3. **Close `EX-04` & `EX-05`:** Complete Bangladesh legal review and independent pentest on staging.
4. **Record Owner Gate E Approval:** Authorize invitation-only Stage B Closed Alpha (`10–20` proposed participants).
