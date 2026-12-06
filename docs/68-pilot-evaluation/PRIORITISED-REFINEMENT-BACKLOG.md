# Prioritised Refinement Backlog — SAJAG (Post-Sprint 21)

| ID | Priority | Problem Statement | Evidence / Blocker | Acceptance Criteria | Owner Approval |
| :--- | :---: | :--- | :--- | :--- | :---: |
| **REF-01** | **P0** | Provision `DEC-012` staging (Neon, Upstash, Vercel, Sentry, Resend) & run isolated backup restore | `DEC-012` blocker | `/api/v1/health/ready` `200 OK`, Redis active, restore drill passed | Yes (`DEC-012`) |
| **REF-02** | **P0** | Close `EX-04` (Bangladesh legal review) & `EX-05` (external pentest on staging) | `EX-04` / `EX-05` blockers | Signed legal checklist; 0 open High/Crit pentest findings | Yes |
| **REF-03** | **P0** | Obtain explicit Gate E owner approval & activate Stage A live rehearsal -> Stage B Closed Alpha | `PILOT_GO_NO_GO_CHECKLIST.md` | 10–20 consented Stage B participants onboarded | Yes (Gate E) |
| **REF-04** | **P1** | Collect stratified BN/Banglish/EN field dataset & measure real FPR/FNR | Missing field corpus | Stratified confusion matrix + 0 unaddressed legit-MFS FPs | Yes (for rule updates) |
| **REF-05** | **P2** | Audit Stage B user comprehension of `"No red flags found"` & mobile `360px` UX | Unverified field UX | >= target comprehension in Stage B tasks | Optional |
