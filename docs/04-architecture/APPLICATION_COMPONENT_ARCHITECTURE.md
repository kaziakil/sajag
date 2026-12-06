# SAJAG (সজাগ) — Application Component Architecture

**Date:** 2026-12-06

---

```mermaid
flowchart LR
    UI["UI Shell & Feature Views (RSC + Leaf Client Components)"] --> API["/api/v1/ Route Handlers"]
    API --> Pre["Normaliser & In-Memory PII Redactor"]
    Pre --> Orch["Analysis Orchestrator"]
    Orch --> Rules["Deterministic Rules Engine"]
    Orch --> Allow["BD Brand Allowlist & Cached Intel"]
    Orch -.->|Stage B+| MLClient["ML Adapter"]
    Rules --> Verdict["Evidence Aggregator & 4-Verdict Engine"]
    Allow --> Verdict
    MLClient -.-> Verdict
    Verdict --> Explain["Reason-Code Template & Action Mapper"]
    API --> Repo["Drizzle Repositories (Reports, Intel, Audit, Feedback)"]
    Repo --> Neon[("Neon PostgreSQL")]
```
