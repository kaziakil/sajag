# 07 — URL Detection Rules

**Work Package:** `ST06-PH20-WP01`  
**Implementation:** [src/server/detection/rules-url.ts](../../src/server/detection/rules-url.ts)

Evaluates static structural features from `preprocessUrl()` (excessive subdomains, IP literals, Punycode/IDN mixed scripts, lookalike/brand impersonation, redirect/sensitive query params, URL shorteners, obfuscated paths) with zero outbound HTTP requests.
