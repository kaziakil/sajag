# 10 — Ingestion and Synchronisation

**Work Package:** `ST06-PH22-WP01`

All new indicators enter via `submitIntelligenceCandidate()` as non-authoritative candidates and must pass RBAC-controlled `transitionIndicatorLifecycle()` review before becoming `published`. Automated external feed sync jobs are inactive pending owner approval of external source licensing.
