# 07 — URL Pipeline Integration

**Work Package:** `ST06-PH19-WP01`

For `inputType: "url"`, `orchestrateAnalysis()` runs `preprocessUrl(originalUrl, canonicalUrl)` (static parsing, IDN/Punycode, shortener detection, sensitive query redaction) with **zero outbound HTTP requests**, redirect following, or link previews.
