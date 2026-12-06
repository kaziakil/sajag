# 04 — Internal Matching Engine

**Work Package:** `ST06-PH22-WP01`  
**Implementation:** `ThreatIntelligenceService` ([src/server/intelligence/service.ts](../../src/server/intelligence/service.ts))

Performs normalised exact/hierarchical matching only against active, verified, non-expired, non-revoked indicators (`isIndicatorActive`), preventing naïve substring matches or false matches on unrelated domains.
