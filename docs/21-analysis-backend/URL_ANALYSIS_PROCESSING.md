# URL Analysis Processing

## Pipeline Integration
URL submissions arriving at `POST /api/v1/analyze/url` are validated with `urlAnalysisSchema` and `preprocessUrl` before orchestration, then processed via `orchestrateAnalysis({ inputType: "url", originalUrl, canonicalUrl, clientIdentifier })`.

## Structural & Safety Checks (`src/server/url-processing/analyzer.ts`)
- Restricts schemes to `http` and `https` only.
- Blocks localhost, loopback (`127.0.0.0/8`, `::1`), private RFC1918/ULA ranges, and link-local addresses to prevent SSRF.
- Extracts canonical host, path, known URL shortener status, and sensitive query parameter count (`sensitiveParamCount`).

## Zero-Fetch Guarantee
- Neither the route handler nor the orchestrator ever issues `fetch()`, DNS resolution, or HTTP redirects against submitted URLs.
- Unit tests verify `globalThis.fetch` is never called during `orchestrateAnalysis`.
