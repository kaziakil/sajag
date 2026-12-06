# 09 — URL Analysis API Integration

**Work Package:** `ST06-PH18-WP01`  
**Endpoint:** `POST /api/v1/analyze/url` ([src/app/api/v1/analyze/url/route.ts](../../src/app/api/v1/analyze/url/route.ts))

Validates `Content-Type: application/json` (`415`), parses JSON (`400`), validates `urlInputSchema` (`400`), and calls `orchestrateAnalysis({ inputType: "url", originalUrl, canonicalUrl, clientIdentifier })`. Never fetches the submitted URL.
