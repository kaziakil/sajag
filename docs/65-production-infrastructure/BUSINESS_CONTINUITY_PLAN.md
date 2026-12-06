# Business Continuity Plan — SAJAG

SAJAG enforces **fail-safe, honest degradation** during partial infrastructure outages:

1. **Database Persistence Failure:** Return `503` / controlled error (`DATABASE_ERROR`). Never return a fake "Report Submitted" confirmation if persistence failed.
2. **ML Inference Unavailability:** Degrade gracefully to deterministic rule-engine + verified threat-intel signals **while explicitly disclosing** that ML assessment was unavailable; never fabricate an ML confidence score.
3. **Threat-Intelligence Lookup Failure:** Disclose verification limitation in result uncertainty notes rather than asserting "verified safe".
4. **Redis Unavailability:** `checkRateLimit()` currently falls back to `unconfigured_bypass` so public scam checks remain accessible; trigger immediate high-priority alert to operators to prevent unmonitored abuse.
5. **Total Analysis Pipeline Failure:** Return controlled HTTP `503` with safe retry guidance (`Retry-After` / user-friendly Bangla & English guidance) rather than a fabricated verdict.
