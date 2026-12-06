# 03 — Indicator Normalisation

**Work Package:** `ST06-PH22-WP01`  
**Implementation:** [src/server/intelligence/normalisation.ts](../../src/server/intelligence/normalisation.ts)

- `normaliseDomain()`: Lowercases hostnames and strips trailing dots/whitespace.
- `normaliseIndicatorUrl()`: Lowercases scheme/hostname and strips tracking parameters (`utm_*`, `fbclid`) while preserving evidence-relevant query keys (`token`, etc.).
- `normalisePhonePrivacyPreserving()`: Formats Bangladesh numbers safely as masked display (`017****44`) plus 64-char SHA-256 hash — never exposing raw personal phone digits in public logs or directory outputs.
