# 01 — Results Experience Architecture

**Work Package:** `ST06-PH24-WP01`  
**Route:** `/results/[id]` ([src/app/results/[id]/page.tsx](../../src/app/results/[id]/page.tsx)) & inline checker `VerdictResultCard`

Server Component validates UUID, checks `DATABASE_URL`, loads non-PII `analysisRecords` & `detectionSignals`, and passes hydrated `VerdictAssessment` to `ResultPageClient` / `ResultDashboard`.
