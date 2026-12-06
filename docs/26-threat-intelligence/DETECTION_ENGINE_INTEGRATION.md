# Detection Engine Integration

## `ThreatIntelligenceService` (`src/server/intelligence/service.ts`)
Exposes `lookupDomain(domain)` and `lookupUrl(url)` for the detection engine. Only returns active, non-expired `verified`/`published` indicators and never performs outbound `fetch()`.
