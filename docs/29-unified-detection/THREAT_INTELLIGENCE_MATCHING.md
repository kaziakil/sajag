# Threat Intelligence Matching

## Adapter (`ThreatIntelligenceService.lookupUrl`)
Runs static domain/URL lookup against active, non-expired, non-revoked `verified`/`published` indicators (`isIndicatorActive`). Zero `fetch()` calls are made; expired and revoked entries return `null`.
