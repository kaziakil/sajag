# 06 — URL Risk Indicator Extraction

**Work Package:** `ST06-PH18-WP01`

`preprocessUrl()` extracts `subdomainCount`, `pathDepth`, `isIpLiteral`, `hasPunycode`, `hasMixedScripts`, `hasRedirectParam`, `isKnownShortener`, `sensitiveQueryParams`, and `hasFragment` deterministically, feeding the rule engine and threat-intel lookup in `orchestrateAnalysis()`.
