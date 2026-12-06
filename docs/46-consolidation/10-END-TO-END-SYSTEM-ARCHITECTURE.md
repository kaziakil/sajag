# 10 — End-to-End System Architecture

```text
[Public Web (Next.js)] + [Android App (Expo RN + Share-to-Check)]
                        │ HTTPS + Zod Validation
                        ▼
        [API Layer (/api/v1/*) + Better Auth + RBAC]
                        │
   ┌────────────────────┼────────────────────┐
   ▼                    ▼                    ▼
[Analysis Orchestrator] [Reporting & Intel] [User Dashboard]
 ├─ PII Redactor         ├─ Candidate Queue  ├─ Strict ownerUserId
 ├─ Rule Engine          ├─ Dual-Duty Verify └─ Data Export/Delete
 ├─ Verified Intel       └─ Public Alerts
 └─ Fail-Safe ML
   │                    │                    │
   └────────────────────┼────────────────────┘
                        ▼
 [Neon PostgreSQL (Drizzle)] + [Upstash Redis] + [Privacy-Safe Telemetry]
```
