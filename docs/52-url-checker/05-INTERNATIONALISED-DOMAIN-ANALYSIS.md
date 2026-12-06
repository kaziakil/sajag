# 05 — Internationalised Domain Analysis

**Work Package:** `ST06-PH18-WP01`  
**Implementation:** `preprocessUrl()` in `src/server/url-processing/analyzer.ts`

Detects Punycode (`xn--`) and mixed-script hostnames (`hasMixedScripts`) to surface homograph/confusable warnings without automatically branding all IDNs as malicious (verified in `tests/unit/url-check.test.ts`).
