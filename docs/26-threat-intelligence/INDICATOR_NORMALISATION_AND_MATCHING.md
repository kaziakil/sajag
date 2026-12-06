# Indicator Normalisation and Matching

## Static Normalisation (`src/server/intelligence/normalisation.ts`)
- `normaliseDomain`: lowercases and trims trailing dots.
- `normaliseIndicatorUrl`: lowercases host and strips tracking parameters (`utm_*`, `fbclid`, `gclid`) without fetching.
- `normalisePhonePrivacyPreserving`: masks Bangladesh phone numbers (`017****44`) + SHA-256 hash.
